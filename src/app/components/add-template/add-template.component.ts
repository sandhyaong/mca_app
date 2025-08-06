import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserServices } from '../../services/user.service';
import { QuillModule } from 'ngx-quill';

@Component({
  selector: 'app-add-template',
  imports: [HeaderComponent, FooterComponent, SidebarComponent, RouterModule, CommonModule, ReactiveFormsModule, QuillModule],
  templateUrl: './add-template.component.html',
  styleUrl: './add-template.component.css'
})
export class AddTemplateComponent implements OnInit {
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: any;
  tempId: any;
  isEdit: boolean = false;
  ausData: any
  templateForm!: FormGroup;

  chatGptModels: any[] = []

  constructor(private fb: FormBuilder, private service: UserServices, private router: Router) {

    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.tempId = navigation.extras.state['tempId'] || null;
      // console.log(this.tempId)
      this.isEdit = true;
    } else {
      this.isEdit = false;
      // console.warn('No navigation state found!'); // Debugging message
    }

    this.templateForm = this.fb.group({
      templateTitle: ['', Validators.required],
      firstParameter: ['', Validators.required], // First parameter always present
      parameters: this.fb.array([]), // Dynamic fields
      templateContent: ['',Validators.required],
      ChatGpt: ['gpt-4',Validators.required],
    });
  }

  ngOnInit(): void {
    this.getAllParameter()
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
    if (this.isEdit == true) {
      this.getTemplateById()
    }
  }

  get parameters() {
    return this.templateForm.get('parameters') as FormArray;
  }

  addParameter() {
    if (this.parameters.length < 9) {
      this.parameters.push(this.fb.control('')); // Optional parameters
    }
  }

  removeParameter(index: number) {
    this.parameters.removeAt(index);
  }

  onSubmit() {
    const requiredFields = ['templateTitle', 'firstParameter', 'templateContent', 'ChatGpt'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.templateForm.controls[field] && this.templateForm.controls[field].invalid) {
        this.templateForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });
    // If any required field is invalid, show an alert and stop execution
    if (isInvalid || !this.templateForm.valid) {
      this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
      // console.log('Some required fields are invalid, stopping API call.');
      return;
    }
    // Extract values
    const firstParam = this.templateForm.value.firstParameter;
    if (firstParam.includes(',')) {
      this.showAlertMessage("Commas are not allowed in Parameter", "danger", "exclamation-octagon");
      return;
    }
    const additionalParams = this.templateForm.value.parameters;
    for (const param of additionalParams) {
      if (param.includes(',')) {
        this.showAlertMessage("Commas are not allowed in parameters", "danger", "exclamation-octagon");
        return;
      }
    }

    // Combine into a single string (template_parameters)
    const templateParameters = [firstParam, ...additionalParams].filter(Boolean).join(', ');

    // Construct final object
    const finalData = {
      current_userid: this.ausData.id,
      template_title: this.templateForm.value.templateTitle,
      template_params: templateParameters, // Merged parameter string
      template_content: this.templateForm.value.templateContent,
      chatgpt_model:this.templateForm.value.ChatGpt
    };
    this.service.addTemplateData(finalData).subscribe({
      next: (response) => {
        // console.log(response.message)
        this.showAlertMessage(response.message, "success", "check-circle");
        this.templateForm.reset()
        setTimeout(() => {
          this.router.navigate(['/template-list']);
        }, 1000);
      },
      error: (error) => {
        console.log(error)
        this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
      }
    })

  }

  // validation code
  get f() {
    return this.templateForm.controls
  }

  showAlertMessage(message: string, type: string, icon: string) {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;
    this.icon = icon

    setTimeout(() => {
      this.showToast = false;
    }, 3000); // Hide toast after 3 seconds
  }


  getTemplateById() {
    this.service.getTemplateById(this.tempId).subscribe({
      next: (response) => {
        // console.log(response.template)
        const data = response.template
        const paramsArray = data.template_params ? data.template_params.split(',').map((param: any) => param.trim()) : [];

        // Assign the first parameter separately
        const firstParamValue = paramsArray.length > 0 ? paramsArray[0] : '';

        // Assign the rest to FormArray
        const otherParams = paramsArray.slice(1).map((param: any) => this.fb.control(param));

        this.templateForm.patchValue({
          templateTitle: data.template_title,
          firstParameter: firstParamValue,
          templateContent: data.template_content,
          ChatGpt:data.chatgpt_model || 'gpt-4'
        });

        // Set the FormArray values dynamically
        const parametersFormArray = this.templateForm.get('parameters') as FormArray;
        parametersFormArray.clear(); // Clear previous values

        otherParams.forEach((control: any) => parametersFormArray.push(control));
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

  updateTemplateDataBy() {
    const requiredFields = ['templateTitle', 'firstParameter', 'templateContent', 'ChatGpt'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.templateForm.controls[field] && this.templateForm.controls[field].invalid) {
        this.templateForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });
    // If any required field is invalid, show an alert and stop execution
    if (isInvalid || !this.templateForm.valid) {
      this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
      // console.log('Some required fields are invalid, stopping API call.');
      return;
    }
    // Extract values
    const firstParam = this.templateForm.value.firstParameter;
    if (firstParam.includes(',')) {
      this.showAlertMessage("Commas are not allowed in Parameter", "danger", "exclamation-octagon");
      return;
    }
    const additionalParams = this.templateForm.value.parameters;
    for (const param of additionalParams) {
      if (param.includes(',')) {
        this.showAlertMessage("Commas are not allowed in parameters", "danger", "exclamation-octagon");
        return;
      }
    }

    // Combine into a single string (template_parameters)
    const templateParameters = [firstParam, ...additionalParams].filter(Boolean).join(', ');

    // Construct final object
    const finalData = {
      current_userid: this.ausData.id,
      template_title: this.templateForm.value.templateTitle,
      template_params: templateParameters, // Merged parameter string
      template_content: this.templateForm.value.templateContent,
      chatgpt_model : this.templateForm.value.ChatGpt
    };
    this.service.updateTemplateById(this.tempId, finalData).subscribe({
      next: (response) => {
        // console.log(response)
        this.showAlertMessage("Update Template Successfully", "success", "check-circle");
        setTimeout(() => {
          this.router.navigate(['/template-list']);
        }, 1000);
      },
      error: (error) => {
        console.log(error)
        this.showAlertMessage("Error Update Template. Please try again.", "danger", "exclamation-octagon");
      }
    })
  }


  getAllParameter() {
    this.service.getAllParameters().subscribe({
      next: (response) => {
        const filteredResponse = response.filter((param: any) => param.param_type === 'chatGpt');
        // console.log(filteredResponse);
        this.chatGptModels = filteredResponse
      },
      error: (error) => {
        console.log(error);
      }
    });
  }


  editorModules = {
    toolbar: [
      [{ font: [] }, { size: [] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ color: [] }, { background: [] }],
      [{ script: 'sub' }, { script: 'super' }],
      [{ header: [1, 2, 3, 4, 5, false] }],
      [{ align: [] }],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['blockquote', 'code-block'],
      ['link', 'image', 'video'],
      ['clean']
    ]
  };

}
