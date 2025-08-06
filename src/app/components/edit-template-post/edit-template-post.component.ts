import { Component, OnInit } from '@angular/core';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { QuillModule } from 'ngx-quill';
import { UserServices } from '../../services/user.service';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { environment } from '../../../environments/environment.prod';

@Component({
  selector: 'app-edit-template-post',
  imports: [FooterComponent, HeaderComponent, SidebarComponent, RouterModule, CommonModule, QuillModule, ReactiveFormsModule, NgSelectModule],
  templateUrl: './edit-template-post.component.html',
  styleUrl: './edit-template-post.component.css'
})
export class EditTemplatePostComponent implements OnInit {

  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: any;
  tempId: any
  tempData: any;
  ausData: any;
  tempPostForm!: FormGroup;
  file: any;
  image: any;
  isImageSelect: boolean = true
  isGenrated: boolean = true
  isTemplateImageGeneration: boolean = false;
  getImageName: any;
  chatGptModels: any[] = [];
  timezones: any[] = [];
  platForms: any[] = [];
  images: any[] = []
  loading: boolean = false;
  image_url: any
  path_template_img: any;
  imagePreviews: any;
  // selectedFiles!: File[];
  selectedFiles: File[] = [];
  uploadedFileNames!: any[];
  isloading: boolean = false

  constructor(private router: Router, private service: UserServices, private fb: FormBuilder) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.tempId = navigation.extras.state['tempId'] || null;
      // console.log(this.tempId)
    }
  }

  ngOnInit(): void {
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
    this.getPostsDataById();
    this.getAllParameter();
    this.isImageSelect = false
    this.formInit();
    const now = new Date();
    const formattedTime = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    // Set the default time value
    this.tempPostForm.controls['selectedTime'].setValue(formattedTime);
    this.path_template_img = environment.templateImageUrl
    this.isTemplateImageGeneration = false
  }

  formInit() {
    this.tempPostForm = this.fb.group({
      templatePostTitle: [''],
      templatePostImage: [null],
      templatePostContent: [''],
      time_zone: ['Australia/Sydney'],
      selectedTime: [],
      scheduled_date_time: [''],
      chatGpt: ['gpt-4'],
      platform: [''],
      instruction: [''],
      image_url: ['', maxImageUrlCountValidator(5)]
    })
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

  onImageUpload(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.imageSelected = !!inputElement?.files?.length; // Type assertion to avoid null error

    if (inputElement.files && inputElement.files.length > 0) {
      this.isImageSelect = true;
      const filesArray = Array.from(inputElement.files);

      // ✅ Check max limit
      // ✅ Check max limit
      if (filesArray.length > 5) {
        this.showAlertMessage("Image upload limit is 5. Please select up to 5 images.", "danger", "exclamation-octagon");
        inputElement.value = ''; // ❌ Clear the file input
        this.imageSelected = false;
        this.isImageSelect = false;
        this.imagePreviews = [];
        this.file = [];
        return;
      }
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];

      // Filter out invalid files
      const invalidFile = filesArray.find(file => !allowedTypes.includes(file.type));
      const oversizeFile = filesArray.find(file => file.size > 1048576); // 1MB size limit

      if (invalidFile) {
        this.showAlertMessage("One or more image types are not allowed. Please try again.", "danger", "exclamation-octagon");
        return;
      }

      if (oversizeFile) {
        this.showAlertMessage("Each file must be less than 1MB. Please try again.", "danger", "exclamation-octagon");
        return;
      }

      // Store files and create preview URLs
      this.selectedFiles = filesArray; // Store the selected files
      this.imagePreviews = filesArray.map(file => URL.createObjectURL(file)); // Create preview URLs

      // Sanity check
      this.selectedFiles.forEach(file => {
        console.log(file.name, file instanceof File); // ✅ must be true
      });
      console.log("Selected Files:", this.selectedFiles);
    } else {
      console.warn("No files selected");
    }

    // const inputElement = event.target as HTMLInputElement;
    // const files = inputElement.files;

    // if (files && files.length > 0) {
    //   const filesArray = Array.from(files);

    //   // validate etc...

    //   this.selectedFiles = filesArray;

    //   this.selectedFiles = filesArray; // Store the selected files
    //   this.imagePreviews = filesArray.map(file => URL.createObjectURL(file)); // Create preview URLs

    //   // Sanity check
    //   this.selectedFiles.forEach(file => {
    //     console.log(file.name, file instanceof File); // ✅ must be true
    //   });
    // }
  }

  openAllImagesInTabs(): void {
    this.imagePreviews.forEach((image: any) => {
      // console.log(image.split(','))
      setTimeout(() => {
        window.open(image.split(','), '_blank'); // Open each image in a new tab
      }, 0)
    });
  }

  getPostsDataById() {
    const now = new Date();
    const formattedTime = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    this.service.getTemplatePostById(this.tempId).subscribe({
      next: (response) => {
        console.log(response.template_post)
        this.tempData = response.template_post
        this.getImageName = response.template_post.template_img
        // console.log(this.getImageName)
        this.tempPostForm.controls['selectedTime'].setValue(response.template_post?.scheduled_date_time
          ? response.template_post.scheduled_date_time.split('T')[1].slice(0, 5)  // Extract HH:MM
          : '');
        this.tempPostForm.setValue({
          templatePostTitle: this.tempData?.template_title || '',
          templatePostContent: this.tempData?.template_content.replace(/\n/g, '<br>') || '',
          templatePostImage: this.tempData?.template_img || '',
          time_zone: this.tempData?.time_zone,
          selectedTime: this.tempPostForm.value.selectedTime,
          instruction: this.tempPostForm.value.instruction || '',
          scheduled_date_time: this.tempData?.scheduled_date_time
            ? this.tempData.scheduled_date_time.split('T')[0]  // Extract YYYY-MM-DD
            : '',
          chatGpt: this.tempData?.chatgpt_model || 'gpt-4',
          platform: this.tempData?.template_platform ? this.tempData.template_platform.split(',') : [],
          image_url: this.tempData?.image_url,

        });
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

  imagePreview: string | null = null;

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string; // Show preview
      };
      reader.readAsDataURL(file);

      // Set the file value in the form
      this.tempPostForm.patchValue({ templatePostImage: file });
    }
  }
  submitted: boolean = false;
  genratePostValidation() {
    this.submitted = true;
    // Apply required validation
    this.tempPostForm.get('selectedTime')?.setValidators(Validators.required);
    this.tempPostForm.get('platform')?.setValidators(Validators.required);
    this.tempPostForm.get('scheduled_date_time')?.setValidators(Validators.required);

    // Update validity of the form controls
    this.tempPostForm.updateValueAndValidity();
  }

  hasError(field: string): boolean {
    return this.submitted && this.tempPostForm.get(field)?.invalid === true;
  }

  updateTemplatePostById() {
    this.genratePostValidation();
    // List of specific fields to validate
    const requiredFields = ['selectedTime', 'platform', 'scheduled_date_time'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.tempPostForm.controls[field] && this.tempPostForm.controls[field].invalid) {
        // console.log(`${field} field is invalid`);
        this.tempPostForm.controls[field].markAsTouched();
        isInvalid = true;
      }
    });
    // Stop execution if any of the specific fields are invalid
    if (isInvalid) {
      this.showAlertMessage("All field required", "danger", "exclamation-octagon")
      // console.log('Some required fields are invalid, stopping API call.');
      return;
    }

    // Platforms that require an image
    const selectedPlatforms = this.tempPostForm.get('platform')?.value || [];
    const requiresImage = selectedPlatforms.includes('Facebook') || selectedPlatforms.includes('Instagram');

    // Check if image URL input has valid entries
    const imageUrlValue = (this.tempPostForm.get('image_url')?.value || '').trim();
    const hasValidImageUrl = imageUrlValue.split(',').some((url: any) => url.trim() !== '');

    // Final image availability check
    const hasImage = this.isImageSelect || this.isImageAlreadyPresent() || hasValidImageUrl;

    if (requiresImage && !hasImage) {
      this.showAlertMessage(
        "Template image is required for Facebook or Instagram.",
        "danger",
        "exclamation-octagon"
      );
      return;
    }

    if (this.isImageSelect == true) {
      // this.fileNames = this.selectedFiles.map(file => file.name).join(', ');
      // console.log(this.fileNames);
      this.service.uploadTemplatePostImage(this.selectedFiles, this.tempId, this.ausData.id).subscribe({
        next: (response) => {
          console.log(response.filenames.join(','))
          const upload_PostImage = response.filenames.join(',');
          const formData = {
            template_title: this.tempPostForm.value.templatePostTitle,
            template_content: this.getPlainText(this.tempPostForm.value.templatePostContent),
            template_img: upload_PostImage,
            time_zone: this.tempPostForm.value.time_zone,
            scheduled_date_time: this.tempPostForm.value.scheduled_date_time + 'T' + this.tempPostForm.value.selectedTime || "",
            chatgpt_model: this.tempPostForm.value.chatGpt || '',
            instruction: this.tempPostForm.value.instruction,
            status: "Save Draft",
            template_platform: this.tempPostForm.value.platform ? this.tempPostForm.value.platform.join(",") : "",
            current_userid: this.ausData.id,
            image_url: this.tempPostForm.value.image_url,
          }
          // console.log(formData)
          this.service.updateTemplatePostById(this.tempId, formData).subscribe({
            next: (response) => {
              // console.log(response)
              this.showAlertMessage("Template Post Updated Successfully", "success", "check-circle");
              this.deleteUnSelectImage();
              setTimeout(() => {
                this.router.navigate(['/template-post']);
              }, 1000);
            },
            error: (error) => {
              this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
              console.log(error)
            }
          })
        },
        error: (error) => {
          console.log(error)
        }
      })
    } else {
      const formData = {
        template_title: this.tempPostForm.value.templatePostTitle,
        template_content: this.getPlainText(this.tempPostForm.value.templatePostContent),
        template_img: this.image_url || this.tempPostForm.value.templatePostImage,
        time_zone: this.tempPostForm.value.time_zone,
        scheduled_date_time: this.tempPostForm.value.scheduled_date_time + 'T' + this.tempPostForm.value.selectedTime || "",
        chatgpt_model: this.tempPostForm.value.chatGpt || '',
        instruction: this.tempPostForm.value.instruction,
        status: "Save Draft",
        template_platform: this.tempPostForm.value.platform ? this.tempPostForm.value.platform.join(",") : "",
        current_userid: this.ausData.id,
        image_url: this.tempPostForm.value.image_url,
      }
      // console.log(formData)
      this.service.updateTemplatePostById(this.tempId, formData).subscribe({
        next: (response) => {
          // console.log(response)
          this.showAlertMessage("Template Post Updated Successfully", "success", "check-circle");
          this.deleteUnSelectImage();
          setTimeout(() => {
            this.router.navigate(['/template-post']);
          }, 1000);
        },
        error: (error) => {
          this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
          console.log(error)
        }
      })
    }

  }

  isImageAlreadyPresent(): boolean {
    return !!this.tempPostForm.value.templatePostImage || !!this.image_url;
  }

  hasFileImage: any;
  hasValidImageUrl: boolean = false;
  imageUrlValue: any

  onImageUrlChange(event: any) {
    const value = event.target.value || '';
    this.hasValidImageUrl = value
      .split(',')
      .map((url: string) => url.trim())
      .filter((url: any) => url !== '').length > 0;
  }

  scheduleTemplatePost() {
    this.genratePostValidation();

    const requiredFields = ['selectedTime', 'platform', 'scheduled_date_time'];
    let isInvalid = false;

    requiredFields.forEach(field => {
      if (this.tempPostForm.controls[field]?.invalid) {
        this.tempPostForm.controls[field].markAsTouched();
        isInvalid = true;
      }
    });

    if (isInvalid) {
      this.showAlertMessage("All field required", "danger", "exclamation-octagon");
      return;
    }

    // Platforms that require an image
    const selectedPlatforms = this.tempPostForm.get('platform')?.value || [];
    const requiresImage = selectedPlatforms.includes('Facebook') || selectedPlatforms.includes('Instagram');

    // Check if image URL input has valid entries
    const imageUrlValue = (this.tempPostForm.get('image_url')?.value || '').trim();
    const hasValidImageUrl = imageUrlValue.split(',').some((url: any) => url.trim() !== '');

    // Final image availability check
    const hasImage = this.isImageSelect || this.isImageAlreadyPresent() || hasValidImageUrl;

    if (requiresImage && !hasImage) {
      this.showAlertMessage(
        "Template image is required for Facebook or Instagram.",
        "danger",
        "exclamation-octagon"
      );
      return;
    }

    const formData = {
      template_title: this.tempPostForm.value.templatePostTitle,
      template_content: this.getPlainText(this.tempPostForm.value.templatePostContent),
      template_img: "", // Set below based on flow
      time_zone: this.tempPostForm.value.time_zone,
      scheduled_date_time: this.tempPostForm.value.scheduled_date_time + 'T' + this.tempPostForm.value.selectedTime || "",
      chatgpt_model: this.tempPostForm.value.chatGpt || '',
      instruction: this.tempPostForm.value.instruction || '',
      status: "Scheduled Post",
      current_userid: this.ausData.id,
      template_platform: selectedPlatforms.join(","),
      image_url: this.tempPostForm.value.image_url,
    };

    if (this.isImageSelect) {
      this.service.uploadTemplatePostImage(this.selectedFiles, this.tempId, this.ausData.id).subscribe({
        next: (response) => {
          formData.template_img = response.filenames.join(',');

          this.callUpdateAPI(formData);
        },
        error: (error) => {
          console.log(error);
          this.showAlertMessage("Image upload failed", "danger", "exclamation-octagon");
        }
      });
    } else {
      formData.template_img = this.image_url || this.getImageName || this.tempPostForm.value.templatePostImage || '';
      this.callUpdateAPI(formData);
    }
  }

  private callUpdateAPI(formData: any) {
    this.service.updateTemplatePostById(this.tempId, formData).subscribe({
      next: (response) => {
        this.showAlertMessage("Template Post Scheduled Successfully", "success", "check-circle");
        this.deleteUnSelectImage();
        setTimeout(() => {
          this.router.navigate(['/template-post']);
        }, 1000);
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error);
      }
    });
  }

  getPlainText(htmlContent: string): string {
    if (!htmlContent) return '';
    return htmlContent.replace(/\n/g, '<br>');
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


  getAllParameter() {

    this.service.getAllParameters().subscribe({
      next: (response) => {
        const filteredTimeZoneResponse = response.filter((param: any) => param.param_type === 'timeZone');
        const filteredChatGptResponse = response.filter((param: any) => param.param_type === 'chatGpt');
        const filteredPlatformResponse = response.filter((param: any) => param.param_type === 'platform');
        // console.log(filteredChatGptResponse);
        // console.log(filteredTimeZoneResponse);
        this.chatGptModels = filteredChatGptResponse;
        this.timezones = filteredTimeZoneResponse;
        this.platForms = filteredPlatformResponse;
        // const defaultTimeZone = this.timezones.find(tz => tz.param_value === 'Australia/Sydney');

        // if (defaultTimeZone) {
        //   this.tempPostForm.controls['time_zone'].setValue(defaultTimeZone.param_value);
        // }
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

  regenratedTemplate() {
    this.loading = true
    const formData = {
      content: this.tempPostForm.value.templatePostContent,
      chatgpt_model: this.tempPostForm.value.chatGpt,
      generate_img: this.isTemplateImageGeneration,
      instruction: this.tempPostForm.value.instruction,
    }
    this.service.regenratedTemplate(formData).subscribe({
      next: (response) => {
        // console.log(response)
        this.tempPostForm.patchValue({
          templatePostContent: response.enhanced_content.replace(/\n/g, '<br>')
        })
        if (response.image_name != null) {
          this.images.push(response.image_name);
        }
        this.loading = false
        // console.log(this.images)
      },
      error: (error) => {
        console.log(error)
        this.loading = false
      }
    })
  }

  selectImage(clientSelectImage: any) {
    // console.log(clientSelectImage)
    this.image_url = clientSelectImage

  }

  manualDeleteImage(image: any, index: any) {
    // console.log(image);
    // console.log(index)
    this.images = this.images.filter(img => img !== image);
  }

  deleteUnSelectImage() {
    // If the array is not empty and has items
    if (this.images && this.images.length > 0) {
      if (this.isImageSelect) {
        // If multiple images are selected, delete all
        this.service.deleteMultipleTemplatePostsImage(this.images).subscribe({
          next: (response) => {
            // console.log('Deleted:', response);
          },
          error: (error) => {
            console.log('Delete error:', error);
          }
        });
      } else {
        // Remove the currently unselected image
        this.images = this.images.filter(img => img !== this.image_url);

        // Call delete API only if there's still something left to delete
        if (this.images.length > 0) {
          this.service.deleteMultipleTemplatePostsImage(this.images).subscribe({
            next: (response) => {
              // console.log('Deleted:', response);
            },
            error: (error) => {
              console.log('Delete error:', error);
            }
          });
        }
      }
    }
  }

  onToggle() {
    this.isTemplateImageGeneration = !this.isTemplateImageGeneration;
    console.log('Checkbox Value:', this.isTemplateImageGeneration);
  }

  openTimePicker() {
    const timeInput = document.getElementById('time') as HTMLInputElement;
    timeInput.showPicker(); // Opens the native time picker
  }

  openDatePicker() {
    const timeInput = document.getElementById('date') as HTMLInputElement;
    timeInput.showPicker(); // Opens the native time picker
  }

  checkAndOpenImage(imageName: any) {
    console.log(imageName)
    if (!imageName) {
      this.showAlertMessage("No image selected", "danger", "exclamation-octagon");
      return;
    }

    // Extract only the filename (remove any directories if present)
    let cleanImageName = imageName.split(',') || [];

    cleanImageName.forEach((image: string) => {
      console.log(image)
      const imageData = {
        image_name_with_type: image.trim(),
        image_category: 'template'
      };

      this.service.checkTemplateImageIsPresent(imageData).subscribe({
        next: (response) => {
          if (response.message === "Success: Image exists") {
            const imageUrl = `${environment.templateImageUrl}/${image.trim()}`;
            window.open(imageUrl, '_blank');
          } else {
            this.showAlertMessage("Selected image not present", "danger", "exclamation-octagon");
          }
        },
        error: (error) => {
          this.showAlertMessage(error?.error?.detail || "An error occurred", "danger", "exclamation-octagon");
        }
      });
    });
  }

  isTwitterSelected = false;
  isImageRequired = false;
  imageSelected = false;

  onPlatformChange(selectedPlatforms: any) {
    const platforms = Array.isArray(selectedPlatforms) ? selectedPlatforms : [selectedPlatforms];

    const platformValues = platforms.map((p: any) => p.param_value);

    this.isTwitterSelected = platformValues.includes('Twitter') && platformValues.length === 1;
    // if(this.isTwitterSelected){
    //   this.showAlertMessage("Twitter No Multi-Selct Option There.", "danger", "exclamation-octagon")
    //   return;
    // }

    this.isImageRequired = platformValues.includes('Facebook') || platformValues.includes('Instagram');

    if (!this.isImageRequired) {
      this.imageSelected = false;
    }

    // Optional: auto-reset to only Twitter if it's selected with others
    if (platformValues.includes('Twitter') && platformValues.length > 1) {
      const twitterOnly = platforms.filter((p: any) => p.param_value === 'Twitter');
      this.tempPostForm.get('platform')?.setValue(twitterOnly);
      selectedPlatforms = []
      this.showAlertMessage("Twitter No Multi-Selct Option There.", "danger", "exclamation-octagon")
    }

    console.log('Selected platform(s):', platformValues);
  }

  addInstantPostData() {
    this.genratePostValidation();
    const requiredFields = ['selectedTime', 'platform', 'scheduled_date_time'];
    let isInvalid = false;

    requiredFields.forEach(field => {
      if (this.tempPostForm.controls[field]?.invalid) {
        this.tempPostForm.controls[field].markAsTouched();
        isInvalid = true;
      }
    });

    if (isInvalid) {
      this.showAlertMessage("All field required", "danger", "exclamation-octagon");
      return;
    }

    // Platforms that require an image
    const selectedPlatforms = this.tempPostForm.get('platform')?.value || [];
    const requiresImage = selectedPlatforms.includes('Facebook') || selectedPlatforms.includes('Instagram');

    // Check if image URL input has valid entries
    const imageUrlValue = (this.tempPostForm.get('image_url')?.value || '').trim();
    const hasValidImageUrl = imageUrlValue.split(',').some((url: any) => url.trim() !== '');

    // Final image availability check
    const hasImage = this.isImageSelect || this.isImageAlreadyPresent() || hasValidImageUrl;

    if (requiresImage && !hasImage) {
      this.showAlertMessage(
        "Template image is required for Facebook or Instagram.",
        "danger",
        "exclamation-octagon"
      );
      return;
    }

    const formData = {
      template_title: this.tempPostForm.value.templatePostTitle,
      template_content: this.getPlainText(this.tempPostForm.value.templatePostContent),
      template_img: "", // Set below based on flow
      time_zone: this.tempPostForm.value.time_zone,
      scheduled_date_time: this.tempPostForm.value.scheduled_date_time + 'T' + this.tempPostForm.value.selectedTime || "",
      chatgpt_model: this.tempPostForm.value.chatGpt || '',
      instruction: this.tempPostForm.value.instruction || '',
      status: "Posted",
      current_userid: this.ausData.id,
      template_platform: selectedPlatforms.join(","),
      image_url: this.tempPostForm.value.image_url,
    };

    if (this.isImageSelect) {
      this.service.uploadTemplatePostImage(this.selectedFiles, this.tempId, this.ausData.id).subscribe({
        next: (response) => {
          formData.template_img = response.filenames.join(',');

          this.callInstantApi(formData);
        },
        error: (error) => {
          console.log(error);
          this.showAlertMessage("Image upload failed", "danger", "exclamation-octagon");
        }
      });
    } else {
      formData.template_img = this.image_url || this.getImageName || this.tempPostForm.value.templatePostImage || '';
      this.callInstantApi(formData);
    }
  }

  private callInstantApi(formData: any) {
    this.isloading = true
    this.service.addInstantTemplatePostData(formData, this.tempId).subscribe({
      next: (response) => {
        this.showAlertMessage("Template Instant Post Successfully", "success", "check-circle");
        this.deleteUnSelectImage();
        this.isloading = false
        setTimeout(() => {
          this.router.navigate(['/template-post']);
        }, 1000);
      },
      error: (error) => {
        this.isloading = false
        console.log(error);
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
      }
    });

  }


  saveDefaultValue() {
    this.genratePostValidation();
    // List of specific fields to validate
    const requiredFields = ['selectedTime', 'platform', 'scheduled_date_time'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.tempPostForm.controls[field] && this.tempPostForm.controls[field].invalid) {
        // console.log(`${field} field is invalid`);
        this.tempPostForm.controls[field].markAsTouched();
        isInvalid = true;
      }
    });
    // Stop execution if any of the specific fields are invalid
    if (isInvalid) {
      this.showAlertMessage("All field required", "danger", "exclamation-octagon")
      // console.log('Some required fields are invalid, stopping API call.');
      return;
    }

    if (this.isImageSelect == true) {
      this.service.uploadTemplatePostImage(this.selectedFiles, this.tempId, this.ausData.id).subscribe({
        next: (response) => {
          // console.log(response.filename)
          const upload_PostImage = response.filenames
          const formData = {
            template_title: this.tempPostForm.value.templatePostTitle,
            template_content: this.getPlainText(this.tempPostForm.value.templatePostContent),
            template_img: upload_PostImage,
            time_zone: this.tempPostForm.value.time_zone,
            scheduled_date_time: this.tempPostForm.value.scheduled_date_time + 'T' + this.tempPostForm.value.selectedTime || "",
            chatgpt_model: this.tempPostForm.value.chatGpt || '',
            instruction: this.tempPostForm.value.instruction,
            status: "Posted",
            template_platform: this.tempPostForm.value.platform ? this.tempPostForm.value.platform.join(",") : "",
            current_userid: this.ausData.id,
            image_url: this.tempPostForm.value.image_url,
          }
          // console.log(formData)
          this.service.updateTemplatePostById(this.tempId, formData).subscribe({
            next: (response) => {
              // console.log(response)
              this.showAlertMessage("Template Post Save Successfully", "success", "check-circle");
              this.deleteUnSelectImage();
              setTimeout(() => {
                this.router.navigate(['/template-post']);
              }, 1000);
            },
            error: (error) => {
              this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
              console.log(error)
            }
          })
        },
        error: (error) => {
          console.log(error)
        }
      })
    } else {
      const formData = {
        template_title: this.tempPostForm.value.templatePostTitle,
        template_content: this.getPlainText(this.tempPostForm.value.templatePostContent),
        template_img: this.image_url || this.tempPostForm.value.templatePostImage,
        time_zone: this.tempPostForm.value.time_zone,
        scheduled_date_time: this.tempPostForm.value.scheduled_date_time + 'T' + this.tempPostForm.value.selectedTime || "",
        chatgpt_model: this.tempPostForm.value.chatGpt || '',
        instruction: this.tempPostForm.value.instruction,
        status: "Posted",
        template_platform: this.tempPostForm.value.platform ? this.tempPostForm.value.platform.join(",") : "",
        current_userid: this.ausData.id,
        image_url: this.tempPostForm.value.image_url,
      }
      // console.log(formData)
      this.service.updateTemplatePostById(this.tempId, formData).subscribe({
        next: (response) => {
          // console.log(response)
          this.showAlertMessage("Template Post Save Successfully", "success", "check-circle");
          this.deleteUnSelectImage();
          setTimeout(() => {
            this.router.navigate(['/template-post']);
          }, 1000);
        },
        error: (error) => {
          this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
          console.log(error)
        }
      })
    }

  }

  deleteImage() {
    console.log(this.selectedFiles)
    console.log(this.tempPostForm.value.templatePostImage)
    if (this.selectedFiles?.length !== 0) {
      this.image = '';
      this.getImageName = '';
      this.imagePreviews = [];
      this.isImageSelect = false;
    } else {
      const rawImageString = this.tempPostForm.value.templatePostImage;
      // Assuming it's a single comma-separated string

      const imageNames = rawImageString.split(',').map((name:any) => name.trim());

      console.log(imageNames);

      console.log(imageNames);
      this.service.deleteMultipleTemplatePostsImage(imageNames).subscribe({
        
        next: (response) => {
          console.log('Deleted:', response);
          this.image = '';
          this.getImageName = '';
          this.imagePreviews = [];
          this.isImageSelect = false;

          // update data in backend

          const formData = {
            template_title: this.tempPostForm.value.templatePostTitle,
            template_content: this.getPlainText(this.tempPostForm.value.templatePostContent),
            template_img: "",
            time_zone: this.tempPostForm.value.time_zone,
            scheduled_date_time: this.tempPostForm.value.scheduled_date_time + 'T' + this.tempPostForm.value.selectedTime || "",
            chatgpt_model: this.tempPostForm.value.chatGpt || '',
            instruction: this.tempPostForm.value.instruction,
            status: this.tempData.status,
            template_platform: this.tempPostForm.value.platform ? this.tempPostForm.value.platform.join(",") : "",
            current_userid: this.ausData.id,
            image_url: this.tempPostForm.value.image_url,
          }
          // console.log(formData)
          this.service.updateTemplatePostById(this.tempId, formData).subscribe({
            next: (response) => {
              // console.log(response)
              // this.showAlertMessage("Template Post Save Successfully", "success", "check-circle");
            },
            error: (error) => {
              this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
              console.log(error)
            }
          })
        },
        error: (error) => {
          console.log('Delete error:', error);
        }
      });
    }

  }

}

export function maxImageUrlCountValidator(max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value || '';
    const urls = value.split(',').map((url: string) => url.trim()).filter(Boolean);
    return urls.length > max ? { maxImages: { actualCount: urls.length, max } } : null;
  };
}


