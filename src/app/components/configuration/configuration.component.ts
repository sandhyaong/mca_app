import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { RouterModule } from '@angular/router';
import { UserServices } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-configuration',
  imports: [SidebarComponent, FooterComponent, HeaderComponent, RouterModule, CommonModule, FormsModule],
  templateUrl: './configuration.component.html',
  styleUrl: './configuration.component.css'
})
export class ConfigurationComponent implements OnInit {
  @ViewChild('scrollTabs') scrollTabs!: ElementRef;

  parameters: any[] = [];
  goals: any[] = [];
  tones: any[] = [];
  audiences: any[] = [];
  postSources: any[] = [];
  platForms: any[] = [];
  timezones: any[] = [];
  postSourceContent: any[] = []
  autoSelectSections: any[] = [];
  prameterId: any[] = [];
  errorMessage = ''
  groupedParams: { [key: string]: { paraid: any; value: any }[] } = {};
  allParameter: { [key: string]: { paraid: any; value: any }[] } = {};
  paramType: string = 'audience';
  paramValue: string = '';
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: any;
  selectedTabIndex: number = 0;
  selectedTabIndex2: number = 0;
  selectedAutoSelectTabIndex: { [key: string]: number } = { 'defaultKey': 0 };
  ausData: any
  isDragging = false;
  startX = 0;
  scrollLeft = 0;
  paramIdToDelete: any;
  sourceTabIndex: any;
  checkedParameterValue: any[] = [];

  chatGptModels: any[] = []

  constructor(private service: UserServices) {
    this.formData.param_type = `auto_select_${22}_${0}`; // Update param_type when tab changes
    this.formData.param_value = []; // Reset param_value when changing tabs
  }

  ngOnInit(): void {
    this.getAllParameters();
    if (Object.keys(this.groupedParams).length > 0) {
      this.selectedTabIndex = 0;
    }
    if (Object.keys(this.allParameter).length > 0) {
      this.selectedTabIndex = 0;
    }

    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
  }

  setActiveTab(tabName: string, index: any) {
    // console.log(index)
    this.paramType = tabName;
    this.selectedTabIndex = index

    const indexValue = this.filterData(22, 0);
    // console.log(indexValue)

  }


  setActiveTabTwo(tabName: string, index: any) {
    this.paramType = tabName;
    this.selectedTabIndex2 = index
    if (this.sourceTabIndex === undefined) {
      this.formData.param_type = `auto_select_${22}_${index}`; // Update param_type when tab changes
      this.formData.param_value = []; // Reset param_value when changing tabs
    } else {
      this.formData.param_type = `auto_select_${this.sourceTabIndex}_${index}`; // Update param_type when tab changes
      this.formData.param_value = []; // Reset param_value when changing tabs
    }

    // console.log("hi")
    const indexValue = this.filterData(this.sourceTabIndex, this.selectedTabIndex2);
    // console.log(indexValue)

  }

  setActiveAutoSelectTab(sectionKey: string, index: number, paraId: any) {
    // console.log(paraId)
    // this.selectedAutoSelectTabIndex = {};
    this.sourceTabIndex = paraId
    this.formData.param_type = `auto_select_${this.sourceTabIndex}_${this.selectedTabIndex2}`; // Update param_type when tab changes
    this.formData.param_value = []; // Reset param_value when changing tabs

    this.selectedAutoSelectTabIndex[sectionKey] = index;
    // console.log("hi")

    const indexValue = this.filterData(this.sourceTabIndex, this.selectedTabIndex2);
    // console.log(indexValue)
  }

  filterData(index: any, index2: any) {
    // console.log(index, index2)
    if (index == undefined) {
      index = 22;
    }
    if (index2 == undefined) {
      index = 0;
    }
    this.autocheckedParameter = []
    const filterParameter = this.selectedParameterData.filter((x: any) => {
      if (x.sourceIndex == parseInt(index, 10) && x.lastIndex == parseInt(index2, 10)) {
        // console.log(filterParameter)
        // console.log(x.param_value)
        this.checkedParameterValue.push(...x.param_value.split(',').map(Number))
        this.autocheckedParameter.push(...x.param_value.split(',').map(Number));
        this.autocheckedParameter = this.autocheckedParameter.flatMap(item =>
          String(item) // Convert item to string if it's not
            .split(',')
            .map(num => Number(num)) // Convert to number
        );
      }
    })
  }



  get autoSelectTabIndex(): number {
    return Object.keys(this.groupedParams).length;  // Dynamically get the last index
  }

  isAutoSelectTabActive(): boolean {
    return this.selectedTabIndex === this.autoSelectTabIndex;
  }

  openAddParameterModal() {
    let ref = document.getElementById('parameter-modal');
    ref?.click()
    console.log("Opening Add Parameter Modal...");
    // Add your modal open logic here
    this.paramValue = ''
  }

  saveAutoSelect() {
    console.log("Saving Auto Select Parameters...");
    // Add your save logic here
  }


  initializeTabSelection() {
    // Set default selected tab for main configuration
    if (this.groupedParams && Object.keys(this.groupedParams).length > 0) {
      this.selectedTabIndex = 0; // Set first tab as default
    }

    // Set default selected tab for each auto-select section
    if (this.autoSelectSections) {
      this.autoSelectSections.forEach(section => {
        this.selectedAutoSelectTabIndex[section.source.paraid] = 0; // Default to first tab
      });
    }
  }


  selectDataAsParTag(type: any, paraid: any) {
    // console.log(type, paraid)
    this.prameterId.push(paraid)
    const formData = {
      param_type: `auto_Select_${type.source.value}`,
      param_value: this.prameterId
    }

    console.log(formData)
  }
  filteredParams: { [key: string]: any[] } = {};
  validParams = ['audience', 'goal', 'platform', 'source', 'timeZone', 'tone']; // Allowed parameter types
  // getAllParameters() {
  //   this.parameters = []; // Clear old data before fetching
  //   this.groupedParams = {}; // Reset groupedParams
  //   this.allParameter = {}; // Reset groupedParams
  //   this.postSourceContent = []; // Reset to prevent duplicates
  //   this.autoSelectSections = []; // Reset to prevent duplicates

  //   this.service.getAllParameters().subscribe({
  //     next: (res: any) => {
  //       this.parameters = res;
  //       this.parameters.forEach(param => {
  //         if (!this.groupedParams[param.param_type]) {
  //           this.groupedParams[param.param_type] = [];
  //         }
  //         this.groupedParams[param.param_type].push({
  //           paraid: param.paraid,
  //           value: param.param_value
  //         });
  //         console.log(this.groupedParams)

  //         // Store only 'source' type parameters in postSourceContent
  //         if (param.param_type === 'source') {
  //           this.postSourceContent.push({
  //             paraid: param.paraid,
  //             type: param.param_type,
  //             value: param.param_value
  //           });
  //         }
  //       });

  //       this.parameters.forEach(param => {
  //         if (!this.allParameter[param.param_type]) {
  //           this.allParameter[param.param_type] = [];
  //         }
  //         this.allParameter[param.param_type].push({
  //           paraid: param.paraid,
  //           value: param.param_value
  //         });
  //       });

  //       // Reset autoSelectSections and populate it again
  //       this.autoSelectSections = this.postSourceContent.map((source) => ({ source }));

  //       // Auto-select the first tab (All Sources)
  //       this.selectedAutoSelectTabIndex['source'] = 0;

  //     },
  //     error: (error) => {
  //       this.errorMessage = 'Failed to load parameters. Please try again later.' + error;
  //     },
  //   });
  // }
  autoSelectParams: { [key: string]: any[] } = {};
  selectedParameterData: any[] = [];
  autocheckedParameter: any[] = []
  getAllParameters() {
    const previousTabIndex = this.selectedAutoSelectTabIndex['source'] || 0;
    this.parameters = [];
    this.groupedParams = {}; // Reset
    this.allParameter = {}; // Reset
    this.postSourceContent = []; // Reset
    this.chatGptModels = []; // Reset

    this.service.getAllParameters().subscribe({
      next: (res: any) => {
        this.parameters = res;
        // console.log(res)
        // Filter only valid parameter types
        this.filteredParams = {};
        this.parameters.forEach(param => {
          if (this.validParams.includes(param.param_type)) {
            if (!this.filteredParams[param.param_type]) {
              this.filteredParams[param.param_type] = [];
            }
            this.filteredParams[param.param_type].push({
              paraid: param.paraid,
              value: param.param_value
            });
          }
          // Store only 'source' type parameters in postSourceContent
          if (param.param_type === 'source') {
            this.postSourceContent.push({
              paraid: param.paraid,
              type: param.param_type,
              value: param.param_value
            });
          }
          // Store only 'source' type parameters in postSourceContent
          if (param.param_type === 'chatGpt') {
            this.chatGptModels.push({
              paraid: param.paraid,
              type: param.param_type,
              value: param.param_value
            });
          }


          if (param.param_type.startsWith("auto_select")) {
            if (!this.autoSelectParams[param.param_type]) {
              this.autoSelectParams[param.param_type] = [];
            }
            // Extract the last number after "_"
            const parts = param.param_type.split("_");
            const lastIndex = parts[parts.length - 1]; // Get last part
            const sourceIndex = parts[parts.length - 2]; // Get last part

            // Convert `param_value` into an array
            let selectedValues = param.param_value
              ? param.param_value.split(",").map((val: any) => val.trim()) // Convert string to array
              : [];

            // console.log(`Param Type: ${param.param_type}, Param value: ${param.param_value}, Last Index: ${lastIndex}`);


            this.selectedParameterData.push({
              param_type: param.param_type,
              param_value: param.param_value,
              lastIndex: lastIndex,
              sourceIndex: sourceIndex
            })
            // console.log(this.selectedParameterData)

            // this.autocheckedParameter.push(param.param_value);
            // this.autocheckedParameter = this.autocheckedParameter.flatMap(item =>
            //   String(item) // Convert item to string if it's not
            //     .split(',')
            //     .map(num => Number(num)) // Convert to number
            // );

            this.autoSelectParams[param.param_type].push({
              paraid: param.paraid,
              value: param.param_value,
              lastIndex: lastIndex,
              selectedValues: selectedValues // Store last index if needed
            });
          }
        });
        // console.log(this.autoSelectParams)

        // Ensure keys are in correct order
        this.groupedParams = {};
        this.validParams.forEach(param => {
          if (this.filteredParams[param]) {
            this.groupedParams[param] = this.filteredParams[param];
          }
        });

        this.autoSelectParams = {};
        this.validParams.forEach(param => {
          if (this.filteredParams[param]) {
            this.autoSelectParams[param] = this.filteredParams[param];
          }
        });

        // Reset autoSelectSections and populate it again
        this.autoSelectSections = this.postSourceContent.map((source) => ({ source }));

        // Restore the previously selected tab instead of defaulting to 0
        if (previousTabIndex < this.postSourceContent.length) {
          this.selectedAutoSelectTabIndex['source'] = previousTabIndex;
        } else {
          this.selectedAutoSelectTabIndex['source'] = 0;
        }

        this.autoSelectSections = this.postSourceContent.map((source) => ({ source }));

        // Set default tab index to the first valid param
        // this.selectedTabIndex = Object.keys(this.groupedParams).length > 0 ? 0 : -1;
      },


      // Reset autoSelectSections and populate it again

      error: (error) => {
        this.errorMessage = 'Failed to load parameters. Please try again later.' + error;
      },
    });
  }

  saveparameterData(paramForm: NgForm) {
    if (paramForm.invalid) {
      this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
      return; // Stop execution if the form is invalid
    }
    const formData = {
      param_type: this.paramType,
      param_value: this.paramValue,
      current_userid: this.ausData.id,
      user_role: this.ausData.role,
      user_email: this.ausData.email,
      user_name: this.ausData.name,
    }
    this.service.addParameterData(formData).subscribe({
      next: (response) => {
        this.getAllParameters()
        setTimeout(() => {
          this.selectedTabIndex; // Restore active tab after saving
        }, 100);
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        // console.log(response.message)
        this.paramValue = ""
        this.parameters = []; // Clear old data before fetching
        this.parameters = []; // Clear old data before fetching
        this.groupedParams = {}; // Reset groupedParams
        this.allParameter = {};
        this.chatGptModels = [];
        let ref = document.getElementById('close');
        ref?.click()
      },
      error: (error) => {
        this.showAlertMessage("Error Prameter Added. Please try again.", "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }


  removeParameterById(parameterId: any) {
    let ref = document.getElementById('delete');
    ref?.click();
    this.paramIdToDelete = parameterId;
    console.log(this.paramIdToDelete)
    console.log(this.ausData.id)
  }

  confirmDelete() {
    if (this.paramIdToDelete != null) {
      this.service.deleteParameterById(this.paramIdToDelete, this.ausData.id).subscribe({
        next: (response) => {
          this.parameters = []; // Clear old data before fetching
          this.groupedParams = {}; // Reset groupedParams
          this.allParameter = {};
          this.showAlertMessage(`${response.message}`, "success", "check-circle");
          // console.log(response.message);
          this.getAllParameters();
          let ref = document.getElementById('close-delete');
          ref?.click()
        },
        error: (error) => {
          this.showAlertMessage("Error Delete Parameter. Please try again.", "danger", "exclamation-octagon");
          console.log(error)
        }
      })
    }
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

  onScroll(event: WheelEvent) {
    const container = event.currentTarget as HTMLElement;
    container.scrollLeft += event.deltaY;
  }

  onMouseDown(event: MouseEvent): void {
    this.isDragging = true;
    this.startX = event.pageX - this.scrollTabs.nativeElement.offsetLeft;
    this.scrollLeft = this.scrollTabs.nativeElement.scrollLeft;
  }

  onMouseMove(event: MouseEvent): void {
    if (!this.isDragging) return;
    event.preventDefault();
    const x = event.pageX - this.scrollTabs.nativeElement.offsetLeft;
    const walk = (x - this.startX) * 2; // Adjust speed if needed
    this.scrollTabs.nativeElement.scrollLeft = this.scrollLeft - walk;
  }

  onMouseUp(): void {
    this.isDragging = false;
  }


  // ===========================


  formData: { param_type: string; param_value: string[] } = {
    param_type: '',
    param_value: []
  };

  // setActiveTabTwo(paramType: string, index: number) {
  //   this.selectedTabIndex2 = index;
  //   this.formData.param_type = paramType; // Update param_type when tab changes
  //   this.formData.param_value = []; // Reset param_value when changing tabs
  // }
  // onCheckboxChange(value: string, event: Event) {
  //   const isChecked = (event.target as HTMLInputElement).checked;
  //   this.formData.param_value = this.checkedParameterValue;

  //   if (isChecked) {
  //     // Add value if checked and not already in the array
  //     if (!this.formData.param_value.includes(value)) {
  //       this.formData.param_value.push(value);
  //     }
  //   } else {
  //     // Remove value if unchecked
  //     const index = this.formData.param_value.indexOf(value);
  //     if (index > -1) {
  //       this.formData.param_value.splice(index, 1);
  //     }
  //   }

  //   console.log('Updated param_value:', this.formData.param_value.join(',')); // Convert only for display
  // }

  onCheckboxChange(value: string, event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;

    // Ensure checkedParameterValue is an array
    if (!Array.isArray(this.autocheckedParameter)) {
      this.autocheckedParameter = [];
    }

    if (isChecked) {
      // Prevent adding duplicate values
      if (!this.autocheckedParameter.includes(value)) {
        this.autocheckedParameter.push(value);
      }
    } else {
      // Remove unchecked value
      this.autocheckedParameter = this.autocheckedParameter.filter(item => item !== value);
    }

    // Assign a clean array to formData.param_value
    this.formData.param_value = [...this.autocheckedParameter];

    console.log('Updated autocheckedParameter:', this.autocheckedParameter);
    console.log('Updated param_value:', this.formData.param_value.join(',')); // Convert only for display
  }

  isChecked(paraid: number, autocheckedParameter: number[], index: any): boolean {
    return autocheckedParameter.includes(paraid);
  }

  saveParaByParaType() {
    const formData = {
      param_type: this.formData.param_type,
      param_value: this.formData.param_value.join(',')
    }
    // console.log(formData)
    this.service.updateParameterData(formData, this.ausData.id).subscribe({
      next: (response) => {
        // console.log(response);
        this.showAlertMessage("Parameter Update successfully!", "success", "check-circle");
        setTimeout(() => {
          this.getAllParameters();
        }, 500)
      },
      error: (error) => {
        console.log(error)
        this.showAlertMessage("Error Update parameter. Please try again.", "danger", "exclamation-octagon");
      }
    })
  }


}
