import { AfterViewChecked, ChangeDetectorRef, Component, ElementRef, OnInit, signal, ViewChild } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { QuillModule } from 'ngx-quill';
import { NgSelectModule } from '@ng-select/ng-select';
import { UserServices } from '../../services/user.service';
import { DomSanitizer, SafeUrl, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from '../../../environments/environment.prod';
import { catchError, forkJoin, of, tap } from 'rxjs';
import * as pdfjsLib from 'pdfjs-dist';

@Component({
  selector: 'app-generatepost',
  imports: [HeaderComponent, FooterComponent, RouterModule, SidebarComponent, ReactiveFormsModule, CommonModule, QuillModule, FormsModule, NgSelectModule],
  templateUrl: './generatepost.component.html',
  styleUrl: './generatepost.component.css'
})
export class GeneratepostComponent implements OnInit, AfterViewChecked {
  postForm!: FormGroup;
  selectedImage: string | null = null;
  editableImageUrl: string | null = null;
  facebookImageUrl: string | null = null;
  instagramImageUrl: string | null = null;
  twitterImageUrl: string | null = null;
  linkedinImageUrl: string | null = null;
  editorContent: string = '';
  errorMessage: any;
  article: any;
  event: any;
  sourceDetails: boolean = false;
  submitted: boolean = false;
  draft: boolean = false;
  loading: boolean = false;
  isGenrate: boolean = false;
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  isUpdate: boolean = false;
  icon: string = "";
  postId: any
  selectedTimezone: string = "";
  selectedTime: string = "";
  file: any;
  imgType: string = 'post';
  imageUrl!: SafeUrl;
  image: any;
  isImageSelect: boolean = false
  ausData: any;
  parameterDataById: any;
  selectedParaid: any
  autoSelectValue: any[] = [];
  filterData: any[] = [];
  selectedFiles: File[] = [];
  uploadedFileNames!: any[];
  isloading: boolean = false
  genratedContent: any;
  imagePreviewsPop: any;
  imageFacebookPreviewsPop: any;
  imageInstagramPreviewsPop: any;
  imageTwitterPreviewsPop: any;
  imageLinkedinPreviewsPop: any;
  postPreview: boolean = false;
  linkedinDocPreview: string = '';
  accountPlatformNameMap: any;
  isDoc: boolean = false;

  ngAfterViewChecked() {
    // Check if the preview is not yet rendered, and re-render the document if necessary
    if (this.renderedCanvases.length > 0 && this.currentPage >= 0) {
      this.showPage(this.currentPage);
    }
  }

  constructor(private fb: FormBuilder, private eRef: ElementRef, private service: UserServices, private router: Router, private route: ActivatedRoute, private sanitizer: DomSanitizer,private cd:ChangeDetectorRef) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.article = navigation.extras.state['article'] || null;
      this.event = navigation.extras.state['event'] || null;
      this.postId = navigation.extras.state['postId'] || null;
      // console.log(this.postId)
      this.sourceDetails = true;
    } else {
      this.sourceDetails = false;
      // console.warn('No navigation state found!'); // Debugging message
    }

    (pdfjsLib as any).GlobalWorkerOptions.workerSrc = '/assets/pdf.worker.min.mjs';

  }
  @ViewChild('facebookFileInput') facebookFileInput!: ElementRef<HTMLInputElement>;
  @ViewChild('instagramFileInput') instagramFileInput!: ElementRef<HTMLInputElement>;
  @ViewChild('twitterFileInput') twitterFileInput!: ElementRef<HTMLInputElement>;
  @ViewChild('linkedinFileInput') linkedinFileInput!: ElementRef<HTMLInputElement>;

  ngOnInit() {
    this.getAllParameters();
    this.initilizeForm();
    if (this.postId) {
      this.getPostDataById()
      this.isUpdate = true
    }
    this.getAllApiGroups();
    const now = new Date();
    const formattedTime = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    // Set the default time value
    this.postForm.controls['selectedTime'].setValue(formattedTime);
    const ausData = sessionStorage.getItem('ausData');
    this.ausData = ausData ? JSON.parse(ausData) : null;

    this.postForm.get('facebookContent')?.valueChanges.subscribe((content: string) => {
      if (content) {
        console.log("112", content)
        this.genratedContent = this.processQuillContent(content);
      } else {
        this.genratedContent = '';
      }
    });
    this.postForm.get('instagramContent')?.valueChanges.subscribe((content: string) => {
      if (content) {
        this.genratedContent = this.processQuillContent(content);
      } else {
        this.genratedContent = '';
      }
    });
    this.postForm.get('twitterContent')?.valueChanges.subscribe((content: string) => {
      if (content) {
        this.genratedContent = this.processQuillContent(content);
      } else {
        this.genratedContent = '';
      }
    });

    this.postForm.get('linkedinContent')?.valueChanges.subscribe((content: string) => {
      if (content) {
        this.genratedContent = this.processQuillContent(content);
      } else {
        this.genratedContent = '';
      }
    });


    const fullscreenState = sessionStorage.getItem('isFullscreen');
    if (fullscreenState) {
      this.isFullscreen = fullscreenState === 'true';
    }


    // Listen for changes in the form field images
    this.postForm.get('image_url')?.valueChanges.subscribe((value: string) => {
      this.updateImagePreviews(value);
    });
    this.postForm.get('facebook_image_url')?.valueChanges.subscribe((value: string) => {
      if(value){this.updateFacebookImagePreviews(value);}
    });
    this.postForm.get('instagram_image_url')?.valueChanges.subscribe((value: string) => {
       if(value){this.updateInstagramImagePreviews(value);}
    });
    this.postForm.get('twitter_image_url')?.valueChanges.subscribe((value: string) => {
       if(value){this.updateTwitterImagePreviews(value);}
    });
    this.postForm.get('linkedin_image_url')?.valueChanges.subscribe((value: string) => {
       if(value){this.updateLinkedinImagePreviews(value);}
    });


    // Listen for changes in the form field vedio

    // this.postForm.get('facebook_video_url')?.valueChanges.subscribe((value) => {
    //   if(value){
    //     console.log(value,"170")
    //   this.updateVideoPreview('facebook', value);
    //   }else{
    //     this.postPreview = false;
    //   }
    // });

    // this.postForm.get('instagram_video_url')?.valueChanges.subscribe((value) => {
    //   this.updateVideoPreview('instagram', value);
    // });
    // this.postForm.get('twitter_video_url')?.valueChanges.subscribe((value) => {
    //   this.updateVideoPreview('twitter', value);
    // });

    // this.postForm.get('linkedin_video_url')?.valueChanges.subscribe((value) => {
    //   this.updateVideoPreview('linkedin', value);
    // });


    // image or vedio Validation
    // facebook
    this.postForm.get('facebook_video_url')?.valueChanges.subscribe((value: string) => {
      const trimmed = value?.trim() ?? '';

      if (trimmed) {
        console.log("189", this.postForm.value)
        const imageValue = this.postForm.get('facebook_image_url')?.value ||  this.facebookFileInput?.nativeElement?.value;
       
        if (imageValue?.trim()) {
           console.log("197")
          this.showAlertMessage(
            "Images + Video not allowed at the same time. Please select one.",
            "danger",
            "exclamation-octagon"
          );
               // this.postForm.patchValue({
        // facebook_video_url: ''
        // }, { emitEvent: false });
          this.postForm.get('facebook_video_url')?.patchValue('');
          this.postForm?.get('facebook_video_url')?.updateValueAndValidity();
            // this.imageFacebookPreviews = [];
        // this.imageFacebookPreviewsPop = [];
        // this.facebookFiles = [];
        // this.clearFileInput('facebook');
        // this.facebookFileInput.nativeElement.value = '';
        }
else{
   console.log("217")
 this.updateVideoPreview('facebook', value);}
      
      } else {
        this.postForm.patchValue({
          facebook_video_url: ''
        }, { emitEvent: false });
        this.postPreview = false;
      }
        
    });

    // instagram
    this.postForm.get('instagram_video_url')?.valueChanges.subscribe((value) => {
        const trimmed = value?.trim() ?? '';
              if (trimmed) {
           const imageValue = this.postForm.get('instagram_image_url')?.value || this.instagramFileInput?.nativeElement?.value;
      if (imageValue?.trim()) {
        // Reset image-related fields when video URL is provided
        this.showAlertMessage("Images + Video Not allowed at one time. Please select onces", "danger", "exclamation-octagon");
          this.postForm.get('instagram_video_url')?.patchValue('');
          this.postForm?.get('instagram_video_url')?.updateValueAndValidity();
            //  this.postForm.patchValue({ instagram_video_url: '' }, { emitEvent: false });
        // Clear the file input and image previews
        // this.imageInstagramPreviews = [];
        // this.imageInstagramPreviewsPop = [];
        // this.instagramFiles = []; // or whatever variable holds file
        // this.clearFileInput('instagram'); // Call helper
      }
      else{
   console.log("247")
 this.updateVideoPreview('instagram', value);}
      
      } else {
        this.postForm.patchValue({
          instagram_video_url: ''
        }, { emitEvent: false });
        this.postPreview = false;
      }
    });
    // twitter
    this.postForm.get('twitter_video_url')?.valueChanges.subscribe((value) => {
        const trimmed = value?.trim() ?? '';
        if (trimmed) {
        console.log("189", this.postForm.value)
        const imageValue = this.postForm.get('twitter_image_url')?.value || this.twitterFileInput?.nativeElement?.value;;
      if (imageValue?.trim()) {
        // Reset image-related fields when video URL is provided
        this.showAlertMessage("Images + Video Not allowed at one time. Please select onces", "danger", "exclamation-octagon");
          this.postForm.get('twitter_video_url')?.patchValue('');
          this.postForm?.get('twitter_video_url')?.updateValueAndValidity();
        // this.postForm.patchValue({
        //   twitter_image_url: '',
        // });

        // Clear the file input and image previews
        // this.imageTwitterPreviews = [];
        // this.imageTwitterPreviewsPop = [];
        // this.twitterFiles = []; // or whatever variable holds file
        // this.clearFileInput('twitter'); // Call helper
      }
           else{
   console.log("279")
 this.updateVideoPreview('twitter', value);}
      
      } else {
        this.postForm.patchValue({
          twitter_video_url: ''
        }, { emitEvent: false });
        this.postPreview = false;
      }
    });
    // linkedin
    this.postForm.get('linkedin_video_url')?.valueChanges.subscribe((value) => {
       const trimmed = value?.trim() ?? '';
        if (trimmed) {
        console.log("189", this.postForm.value)
        const imageValue = this.postForm.get('linkedin_image_url')?.value ||  this.linkedinFileInput?.nativeElement?.value || this.postForm.get('linkedin_docs')?.value ;
      if (imageValue?.trim()) {
        // Reset image-related fields when video URL is provided
        this.showAlertMessage("Images + Video + Document Not allowed at one time. Please select onces", "danger", "exclamation-octagon");
          this.postForm.get('linkedin_video_url')?.patchValue('');
          this.postForm?.get('linkedin_video_url')?.updateValueAndValidity();
        // this.postForm.patchValue({
        //   linkedin_image_url: '',
        // });

        // Clear the file input and image previews
        // this.imageLinkedinPreviews = [];
        // this.imageLinkedinPreviewsPop = [];
        // this.linkedinFiles = []; // or whatever variable holds file
        // this.clearFileInput('linkedin'); // Call helper
      }
      else{
   console.log("315")
 this.updateVideoPreview('linkedin', value);}
      
      } else {
        this.postForm.patchValue({
          linkedin_video_url: ''
        }, { emitEvent: false });
        this.postPreview = false;
      }
    });


    this.postForm.get('linkedin_docs')?.valueChanges.subscribe((value) => {
       const trimmed = value?.trim() ?? '';
if(trimmed){
       const imageValue = this.postForm.get('linkedin_image_url')?.value ||  this.linkedinFileInput?.nativeElement?.value || this.postForm.get('linkedin_video_url')?.value ;
      if (imageValue?.trim()) {
        console.log("331");
        // Clear image & video
        this.showAlertMessage("Images + Video + Document Not allowed at one time. Please select onces", "danger", "exclamation-octagon");
        // this.postForm.get('linkedin_image_url')?.setValue('');
        // this.postForm.get('linkedin_video_url')?.patchValue('');
        // this.postForm.get('linkedin_image_upload')?.patchValue('');
        // this.postForm.get('linkedin_image_url')?.updateValueAndValidity();
        // this.postForm.get('linkedin_video_url')?.updateValueAndValidity();
        // this.postForm.get('linkedin_image_upload')?.updateValueAndValidity();
        this.postForm.get('linkedin_docs')?.patchValue('');
        this.postForm?.get('linkedin_docs')?.updateValueAndValidity();
        // // Reset other previews and inputs
        // this.linkedinVideoPreview = '';
        // this.imageLinkedinPreviews = [];
        // this.imageLinkedinPreviewsPop = [];
        // this.linkedinFiles = [];
        // this.clearFileInput('linkedin');

        // this.linkedinDocPreview = value.trim(); // Set the doc preview
      // } else {
        // this.linkedinDocPreview = '';
      }
       else{
   console.log("315")
         this.linkedinDocPreview = '';
//  this.updateDocPreview('linkedin', value);}
    }
  }
     else {
        this.postForm.patchValue({
          linkedin_docs: ''
        }, { emitEvent: false });
        this.postPreview = false;
      }
    });
  }
  // This method will sanitize the URL for use in iframe
  getSanitizedUrl(url: string) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }


  clearFileInput(platform: string): void {
    const fileInput = document.getElementById(`${platform}FileInput`) as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  goals: any[] = [];
  tones: any[] = [];
  audiences: any[] = [];
  postSources: any[] = [];
  platForms: any[] = [];
  parameters: any[] = [];
  timezones: any[] = [];
  autoSelectParams: any;
  selectedParameterData: any[] = [];

  filteredTimezones = [...this.timezones];

  chatGptModels: any[] = []

  imagePreviews: any

  imageFacebookPreviews: any
  imageInstagramPreviews: any
  imageTwitterPreviews: any
  imageLinkedinPreviews: any

  initilizeForm() {
    this.isUpdate = false
    this.postForm = this.fb.group({
      title: [this.article ? this.article.title : this.event ? this.event.title : ''],
      post_img_url: null,
      goal: null,
      tone: null,
      audience: null,
      source: [this.article ? 'News Article' : this.event ? 'Events' : ''],
      platform: [''],
      ChatGpt: ['gpt-4'],
      instructions: [''],
      content: ['', Validators.required],
      post_schedule_date_time: [''],
      time_zone: ['Australia/Sydney'],
      selectedTime: [],
      posted_by: [''],
      image_url: ['', maxImageUrlCountValidator(5)],


      facebookContent: [''],
      instagramContent: [''],
      twitterContent: [''],
      linkedinContent: [''],

      facebook_image_upload: [''],
      instagram_image_upload: [''],
      twitter_image_upload: [''],
      linkedin_image_upload: [''],

      facebook_image_url: ['', maxImageUrlCountValidator(5)],
      instagram_image_url: ['', maxImageUrlCountValidator(5)],
      twitter_image_url: ['', maxImageUrlCountValidator(5)],
      linkedin_image_url: ['', maxImageUrlCountValidator(5)],

      facebook_video_url: [''],
      instagram_video_url: [''],
      twitter_video_url: [''],
      linkedin_video_url: [''],
      linkedin_docs: [''],

      socialMediaGroups: ['']
    });

    // Automatically add comma at end
    this.postForm.get('image_url')?.valueChanges.subscribe(value => {
      if (value && !value.trim().endsWith(',')) {
        this.postForm.get('image_url')?.patchValue(value.trim() + ',', { emitEvent: false });
      }
    });

    // Automatically add comma at end
    this.postForm.get('facebook_image_url')?.valueChanges.subscribe(value => {
      if (value && !value.trim().endsWith(',')) {
        this.postForm.get('facebook_image_url')?.patchValue(value.trim() + ',', { emitEvent: false });
      }
       const trimmed = value?.trim() ?? '';

      if (trimmed) {
        console.log("189", this.postForm.value)
        const videoValue = this.postForm.get('facebook_video_url')?.value;
        if (videoValue?.trim()) {
          this.showAlertMessage(
            "Images + Video not allowed at the same time. Please select one.",
            "danger",
            "exclamation-octagon"
          );
          this.postForm.get('facebook_image_url')?.patchValue('');
          this.postForm?.get('facebook_image_url')?.updateValueAndValidity();
        }
else{ 
  console.log("439",value);
  this.facebookVideoPreview = "";
//  this.updateFacebookImagePreviews(value);
}     
      } else {
     this.imageFacebookPreviews = [];
       this.imageFacebookPreviewsPop = [];
     this.imageFacebookPreviews = this.platformImagePreviews['facebook'];
      
        // this.facebookFileInput.nativeElement.value = '';
        this.postForm.patchValue({
          facebook_image_url: ''
        }, { emitEvent: false });
        this.postPreview = false;
      } 
    }); // Automatically add comma at end
    this.postForm.get('instagram_image_url')?.valueChanges.subscribe(value => {
      if (value && !value.trim().endsWith(',')) {
        this.postForm.get('instagram_image_url')?.patchValue(value.trim() + ',', { emitEvent: false });
      }

    const trimmed = value?.trim() ?? '';

      if (trimmed) {
        console.log("189", this.postForm.value)
        const videoValue = this.postForm.get('instagram_video_url')?.value;
        if (videoValue?.trim()) {
          this.showAlertMessage(
            "Images + Video not allowed at the same time. Please select one.",
            "danger",
            "exclamation-octagon"
          );
          this.postForm.get('instagram_image_url')?.patchValue('');
          this.postForm?.get('instagram_image_url')?.updateValueAndValidity();
        }
else{ 
  console.log("406",value);
  this.instagramVideoPreview = "";
}     
      } else {
     this.imageInstagramPreviews = [];
       this.imageInstagramPreviewsPop = [];
     this.imageInstagramPreviews = this.platformImagePreviews['instagram'];
      
        // this.facebookFileInput.nativeElement.value = '';
        this.postForm.patchValue({
          instagram_image_url: ''
        }, { emitEvent: false });
        this.postPreview = false;
      }
    }); // Automatically add comma at end
    this.postForm.get('twitter_image_url')?.valueChanges.subscribe(value => {
      if (value && !value.trim().endsWith(',')) {
        this.postForm.get('twitter_image_url')?.patchValue(value.trim() + ',', { emitEvent: false });
      }
 const trimmed = value?.trim() ?? '';

      if (trimmed) {
        console.log("189", this.postForm.value)
        const videoValue = this.postForm.get('twitter_video_url')?.value;
        if (videoValue?.trim()) {
          this.showAlertMessage(
            "Images + Video not allowed at the same time. Please select one.",
            "danger",
            "exclamation-octagon"
          );
          this.postForm.get('twitter_image_url')?.patchValue('');
          this.postForm?.get('twitter_image_url')?.updateValueAndValidity();
        }
else{ 
  console.log("509",value);
  this.twitterVideoPreview = "";
}     
      } else {
     this.imageTwitterPreviews = [];
       this.imageTwitterPreviewsPop = [];
     this.imageTwitterPreviews = this.platformImagePreviews['twitter'];
      
        // this.facebookFileInput.nativeElement.value = '';
        this.postForm.patchValue({
          twitter_image_url: ''
        }, { emitEvent: false });
        this.postPreview = false;
      } 
    }); // Automatically add comma at end
    this.postForm.get('linkedin_image_url')?.valueChanges.subscribe(value => {
      if (value && !value.trim().endsWith(',')) {
        this.postForm.get('linkedin_image_url')?.patchValue(value.trim() + ',', { emitEvent: false });
      }
       const trimmed = value?.trim() ?? '';

      if (trimmed) {
        console.log("189", this.postForm.value)
        const videoValue = this.postForm.get('linkedin_video_url')?.value;
          const docValue = this.postForm.get('linkedin_docs')?.value?.trim();
        if (videoValue?.trim() || docValue) {
          this.showAlertMessage(
            "Images + Video + Document not allowed at the same time. Please select one.",
            "danger",
            "exclamation-octagon"
          );
          this.postForm.get('linkedin_image_url')?.patchValue('');
          this.postForm?.get('linkedin_image_url')?.updateValueAndValidity();
      //      this.imageLinkedinPreviews = [];
      //  this.imageLinkedinPreviewsPop = [];
      // this.platformImagePreviews['linkedin'] =[];
      // this.cd.detectChanges();
      // console.log("567");
       
        }
else{ 
  console.log("439",value);
  this.linkedinVideoPreview = "";
  this.linkedinFileInput.nativeElement.value = "";
    // this.imageLinkedinPreviews = []; 
    //   this.imageLinkedinPreviewsPop = [];
}     
      } else {
     this.imageLinkedinPreviews = [];
       this.imageLinkedinPreviewsPop = [];
     this.imageLinkedinPreviews = this.platformImagePreviews['linkedin'];
      
        // this.facebookFileInput.nativeElement.value = '';
        this.postForm.patchValue({
          linkedin_image_url: ''
        }, { emitEvent: false });
        this.postPreview = false;
      } 
    });
  }


  imageSocialPreviews = {
    facebook: [] as string[],
    instagram: [] as string[],
    twitter: [] as string[],
    linkedin: [] as string[],
  };

  imageSocialPreviewsPop = {
    facebook: [] as string[],
    instagram: [] as string[],
    twitter: [] as string[],
    linkedin: [] as string[],
  };


  updateImagePreviews(value: string) {
    if (value) {
      this.imagePreviewsPop = value
        .split(',')
        .map(url => url.trim())  // remove extra spaces
        .filter(url => url.length > 0);  // remove empty strings
    } else {
      this.imagePreviewsPop = [];
    }
  }
  updateFacebookImagePreviews(value: string) {
    if (value) {
      this.imageFacebookPreviewsPop = value
        .split(',')
        .map(url => url.trim())  // remove extra spaces
        .filter(url => url.length > 0);  // remove empty strings
    } else {
      this.imageFacebookPreviewsPop = [];
    }
  }
  updateInstagramImagePreviews(value: string) {
    if (value) {
      this.imageInstagramPreviewsPop = value
        .split(',')
        .map(url => url.trim())  // remove extra spaces
        .filter(url => url.length > 0);  // remove empty strings
    } else {
      this.imageInstagramPreviewsPop = [];
    }
  }
  updateTwitterImagePreviews(value: string) {
    if (value) {
      this.imageTwitterPreviewsPop = value
        .split(',')
        .map(url => url.trim())  // remove extra spaces
        .filter(url => url.length > 0);  // remove empty strings
    } else {
      this.imageTwitterPreviewsPop = [];
    }
  }
  updateLinkedinImagePreviews(value: string) {
    if (value) {
      this.imageLinkedinPreviewsPop = value
        .split(',')
        .map(url => url.trim())  // remove extra spaces
        .filter(url => url.length > 0);  // remove empty strings
    } else {
      this.imageLinkedinPreviewsPop = [];
    }
  }


  get allImages(): string[] {
    return [...(this.imagePreviews || []), ...(this.imagePreviewsPop || [])];
  }
  get allFacebookImages(): string[] {
    return [...(this.imageFacebookPreviews || []), ...(this.imageFacebookPreviewsPop || [])];
  }
  get allInstagramImages(): string[] {
    return [...(this.imageInstagramPreviews || []), ...(this.imageInstagramPreviewsPop || [])];
  }
  get allTwitterImages(): string[] {
    return [...(this.imageTwitterPreviews || []), ...(this.imageTwitterPreviewsPop || [])];
  }
  get allLinkedinImages(): string[] {
    return [...(this.imageLinkedinPreviews || []), ...(this.imageLinkedinPreviewsPop || [])];
  }


  facebookVideoPreview: string = '';
  instagramVideoPreview: string = '';
  twitterVideoPreview: string = '';
  linkedinVideoPreview: string = '';

  updateVideoPreview(platform: string, value: string) {
    const trimmedUrl = value?.trim() ?? null;

    if (!trimmedUrl) {
      this.setPlatformVideoPreview(platform, '');
      return;
    }

    // Validate if it's a proper video URL (basic check)
    const isValidUrl = /^(http(s?):)([/|.|\w|\s-])*\.(mp4|mov|webm)$/i.test(trimmedUrl);

    if (isValidUrl) {
      this.setPlatformVideoPreview(platform, trimmedUrl);
    } else {
      this.setPlatformVideoPreview(platform, '');
      this.showAlertMessage("Invalid video URL", "danger", "exclamation-octagon");
      console.warn(`Invalid video URL for ${platform}`);
    }
  }

  private setPlatformVideoPreview(platform: string, url: string) {
    switch (platform) {
      case 'facebook':
        this.facebookVideoPreview = url;
        break;
      case 'instagram':
        this.instagramVideoPreview = url;
        break;
      case 'twitter':
        this.twitterVideoPreview = url;
        break;
      case 'linkedin':
        this.linkedinVideoPreview = url;
        break;
    }
  }




  // onImageUpload(event: Event) {
  //   const inputElement = event.target as HTMLInputElement;
  //   this.imageSelected = !!inputElement?.files?.length; // Type assertion to avoid null error

  //   if (inputElement.files && inputElement.files.length > 0) {
  //     this.isImageSelect = true;
  //     this.postPreview = true;
  //     const filesArray = Array.from(inputElement.files);
  //     this.selectedFiles = filesArray

  //     // ✅ Check max limit
  //     // ✅ Check max limit
  //     if (filesArray.length > 5) {
  //       this.showAlertMessage("Image upload limit is 5. Please select up to 5 images.", "danger", "exclamation-octagon");
  //       inputElement.value = ''; // ❌ Clear the file input
  //       this.imageSelected = false;
  //       this.isImageSelect = false;
  //       this.imagePreviews = [];
  //       this.file = [];
  //       return;
  //     }
  //     const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];

  //     // Filter out invalid files
  //     const invalidFile = filesArray.find(file => !allowedTypes.includes(file.type));
  //     const oversizeFile = filesArray.find(file => file.size > 1048576); // 1MB size limit

  //     if (invalidFile) {
  //       this.showAlertMessage("One or more image types are not allowed. Please try again.", "danger", "exclamation-octagon");
  //       return;
  //     }

  //     if (oversizeFile) {
  //       this.showAlertMessage("Each file must be less than 1MB. Please try again.", "danger", "exclamation-octagon");
  //       return;
  //     }

  //     // Store files and create preview URLs
  //     this.selectedFiles = filesArray; // Store the selected files
  //     this.imagePreviews = filesArray.map(file => URL.createObjectURL(file)); // Create preview URLs

  //     console.log("Selected Files:", this.selectedFiles);
  //   } else {
  //     console.warn("No files selected");
  //   }
  // }

  platformImagePreviews: { [key: string]: string[] } = {};

  onImageUpload(event: Event, platform: string) {
    // facebook
     if(this.postForm && this.postForm.get('facebook_video_url')?.value){
     this.showAlertMessage(
            "Images + Video not allowed at the same time. Please select one.",
            "danger",
            "exclamation-octagon"
          );
          this.facebookFileInput.nativeElement.value = '';
      return;
     }
       this.facebookVideoPreview = "";
      //  Instagram
         if(this.postForm && this.postForm.get('instagram_video_url')?.value){
     this.showAlertMessage(
            "Images + Video not allowed at the same time. Please select one.",
            "danger",
            "exclamation-octagon"
          );
          this.instagramFileInput.nativeElement.value = '';
      return;
     }
       this.instagramVideoPreview = "";
      // Twitter
  if(this.postForm && this.postForm.get('twitter_video_url')?.value){
     this.showAlertMessage(
            "Images + Video not allowed at the same time. Please select one.",
            "danger",
            "exclamation-octagon"
          );
          this.twitterFileInput.nativeElement.value = '';
      return;
     }
       this.twitterVideoPreview = "";
      //  LinkedIn Image -video
        if(this.postForm && this.postForm.get('linkedin_video_url')?.value){
     this.showAlertMessage(
            "Images + Video not allowed at the same time. Please select one.",
            "danger",
            "exclamation-octagon"
          );
          this.linkedinFileInput.nativeElement.value = '';
      return;
     }
       this.linkedinVideoPreview = "";
      //  Liknedin image-doc
           if(this.postForm && this.postForm.get('linkedin_docs')?.value){
     this.showAlertMessage(
            "Images + doc not allowed at the same time. Please select one.",
            "danger",
            "exclamation-octagon"
          );
          this.linkedinFileInput.nativeElement.value = '';
      return;
     }
       this.linkedinDocPreview = "";
    const inputElement = event.target as HTMLInputElement;
    const filesArray = inputElement.files ? Array.from(inputElement.files) : [];

    if (!filesArray.length) return;

    if (filesArray.length > 5) {
      this.showAlertMessage("Image upload limit is 5. Please select up to 5 images.", "danger", "exclamation-octagon");
      inputElement.value = '';
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    const invalidFile = filesArray.find(file => !allowedTypes.includes(file.type));
    const oversizeFile = filesArray.find(file => file.size > 1048576); // 1MB

    if (invalidFile || oversizeFile) {
      this.showAlertMessage("Invalid file(s). Only JPEG/PNG under 1MB allowed.", "danger", "exclamation-octagon");
      return;
    }

    const previews = filesArray.map(file => URL.createObjectURL(file));

    this.isImageSelect = true;
    this.postPreview = true;

    // Set generic platform map
    this.platformImagePreviews[platform] = previews;

    // Dynamically assign to specific preview arrays used in template
    switch (platform) {
      case 'facebook':
        this.imageFacebookPreviews = [...(this.imageFacebookPreviews || []), ...previews];
        console.log(this.imageFacebookPreviews,"644");
        this.facebookFiles = [...(this.facebookFiles || []), ...filesArray];
        break;
      case 'instagram':
        this.imageInstagramPreviews = [...(this.imageInstagramPreviews || []), ...previews];
        this.instagramFiles = [...(this.instagramFiles || []), ...filesArray];
        break;
      case 'twitter':
        this.imageTwitterPreviews = [...(this.imageTwitterPreviews || []), ...previews];
        this.twitterFiles = [...(this.twitterFiles || []), ...filesArray];
        break;
      case 'linkedin':
        this.imageLinkedinPreviews = [...(this.imageLinkedinPreviews || []), ...previews];
        this.linkedinFiles = [...(this.linkedinFiles || []), ...filesArray];
        break;
    }
  }



  platformImageUrls: { [platform: string]: string[] } = {
    facebook: [],
    instagram: [],
    twitter: [],
    linkedin: []
  };

  // openAllImagesInTabs(): void {
  //   this.imagePreviews.forEach((image: any) => {
  //     // console.log(image)
  //     setTimeout(() => {
  //       window.open(image, '_blank'); // Open each image in a new tab
  //     }, 0)
  //   });
  // }

  openAllImagesInTabs(platform: string): void {
    let imagesToOpen: string[] = [];
    // console.log(platform)

    switch (platform) {
      case 'facebook':
        imagesToOpen = this.imageFacebookPreviews || [];
        break;
      case 'instagram':
        imagesToOpen = this.imageInstagramPreviews || [];
        break;
      case 'twitter':
        imagesToOpen = this.imageTwitterPreviews || [];
        break;
      case 'linkedin':
        imagesToOpen = this.imageLinkedinPreviews || [];
        break;
      case 'common':
        imagesToOpen = this.imagePreviews || [];
        break;
      default:
        console.warn('Unsupported platform selected.');
        return;
    }

    // Open each image in a new tab
    imagesToOpen.forEach((image: string) => {
      setTimeout(() => {
        window.open(image, '_blank');
      }, 0);
    });
  }

  // UploadImage() {
  //   if (!this.file) {
  //     alert('Please select a file!');
  //     return;
  //   }
  //   this.service.uploadPostImage(this.file, this.imgType).subscribe({
  //     next: (response) => {
  //       console.log(response.file_path)
  //       this.editableImageUrl = response.file_path.split('\\').pop(); // Extract filename
  //       console.log(this.editableImageUrl); // Output: linked_IZ6CbU.png
  //     },
  //     error: (err) => {
  //       console.log(err)
  //     },
  //   });
  // }

  postData: any;

  getPostDataById() {
    if (!this.postId) {
      console.error("No post ID found!");
      return;
    }


    this.isGenrate = true
    // console.log(this.postId)
    this.service.getPostById(this.postId).subscribe({
      next: (res) => {
        this.postData = res.post
        console.log(res.post)
        this.postForm.controls['selectedTime'].setValue(res.post?.post_schedule_date_time
          ? res.post.post_schedule_date_time.split('T')[1].slice(0, 5)  // Extract HH:MM
          : '');
        this.postForm.patchValue({
          title: res.post?.post_title ?? '',
          // post_img_url: res.post?.post_img_url ?? '',
          goal: res.post?.post_goal ? res.post.post_goal.split(',') : [],
          tone: res.post?.tonality ? res.post.tonality.split(',') : [],
          audience: res.post?.target_audience ? res.post.target_audience.split(',') : [],
          source: res.post?.post_source,
          platform: res.post?.posting_platform ? res.post.posting_platform.split(',') : [],
          instructions: res.post?.post_instructions ?? '',
          content: res.post?.post_content ?? '',
          post_schedule_date_time: res.post?.post_schedule_date_time
            ? res.post.post_schedule_date_time.split('T')[0]  // Extract YYYY-MM-DD
            : '',
          time_zone: res.post?.time_zone ?? '',
          ChatGpt: res.post?.chatgpt_model ?? '',
          posted_by: res.post?.posted_by ?? null,
          image_url: res.post?.image_url ?? '',

          facebookContent: res.post?.facebook_content,
          instagramContent: res.post?.insta_content,
          twitterContent: res.post?.twitter_content,
          linkedinContent: res.post?.linkedin_content,

          facebook_image_url: res.post?.facebook_image_url,
          instagram_image_url: res.post?.insta_image_url,
          twitter_image_url: res.post?.twitter_image_url,
          linkedin_image_url: res.post?.linkedin_image_url,

          facebook_video_url: res.post?.facebook_video_url,
          instagram_video_url: res.post?.insta_video_url,
          twitter_video_url: res.post?.twitter_video_url,
          linkedin_video_url: res.post?.linkedin_video_url,

          linkedin_docs: res.post?.linkedin_docs,
        });
        // this.selectedImage = res.post?.facebook_image_upload ?? "";
        this.facebookImageUrl = res.post?.facebook_image_upload ?? "";
        this.instagramImageUrl = res.post?.insta_image_upload ?? "";
        this.twitterImageUrl = res.post?.twitter_image_upload ?? "";
        this.linkedinImageUrl = res.post?.linkedin_image_upload ?? "";
        // console.log(this.selectedImage)

        const docBase64 = res.post?.linkedin_docs;

        if (docBase64 && docBase64.startsWith('data:application/pdf;base64,')) {
          this.linkedinDocPreview = docBase64;
          this.loadPdfFromBase64(docBase64);
        } else {
          console.warn("Invalid or missing LinkedIn document base64.");
        }

        // Handle multiple images for each platform

        // const baseUrl = 'http://localhost:8000/post_img/'


        const fileName = res.post?.linkedin_docs?.trim();

        if (fileName) {
          const rawUrl = `http://localhost:8000/post_document/${fileName}`;
          this.linkedinDocPreview = rawUrl;
          console.log(this.linkedinDocPreview)
        } else {
          console.warn("LinkedIn document is missing.");
          this.linkedinDocPreview = '';
        }



        // this.linkedinDocPreview = res.post?.linkedin_docs
        //   ? res.post.linkedin_docs.split(',').map((url: any) =>'http://localhost:8000/post_document/' +  url.trim()).filter(Boolean)
        //   : [];

        console.log(this.linkedinDocPreview[0])

        this.imageFacebookPreviewsPop = res.post?.facebook_image_url
          ? res.post.facebook_image_url.split(',').map((url: any) => url.trim()).filter(Boolean)
          : [];

        this.imageInstagramPreviewsPop = res.post?.insta_image_url
          ? res.post.insta_image_url.split(',').map((url: any) => url.trim()).filter(Boolean)
          : [];

        this.imageTwitterPreviewsPop = res.post?.twitter_image_url
          ? res.post.twitter_image_url.split(',').map((url: any) => url.trim()).filter(Boolean)
          : [];

        this.imageLinkedinPreviewsPop = res.post?.linkedin_image_url
          ? res.post.linkedin_image_url.split(',').map((url: any) => url.trim()).filter(Boolean)
          : [];


        this.imageFacebookPreviews = res.post?.facebook_image_upload
          ? res.post.facebook_image_upload.split(',').map((url: any) => 'http://localhost:8000/post_img/' + url.trim()).filter(Boolean)
          : [];

        this.imageInstagramPreviews = res.post?.insta_image_upload
          ? res.post.insta_image_upload.split(',').map((url: any) => 'http://localhost:8000/post_img/' + url.trim()).filter(Boolean)
          : [];

        this.imageTwitterPreviews = res.post?.twitter_image_upload
          ? res.post.twitter_image_upload.split(',').map((url: any) => 'http://localhost:8000/post_img/' + url.trim()).filter(Boolean)
          : [];

        this.imageLinkedinPreviews = res.post?.linkedin_image_upload
          ? res.post.linkedin_image_upload.split(',').map((url: any) => 'http://localhost:8000/post_img/' + url.trim()).filter(Boolean)
          : [];

        console.log(this.imageFacebookPreviews)

        // Clear the Pop arrays
        // this.imageFacebookPreviewsPop = [];
        // this.imageInstagramPreviewsPop = [];
        // this.imageTwitterPreviewsPop = [];
        // this.imageLinkedinPreviewsPop = [];
        // this.imagePreviewsPop = [];
      },
      error: (error) => {
        console.error("Error fetching post:", error);
      }
    });
  }


  imageUnavailable() {
    if (this.selectedImage == '') {
      this.showAlertMessage("Image Unavlible", "danger", "exclamation-octagon");
    }
  }


  updatePostById() {
    // console.log(this.postId)
    // if (this.file?.size > 1048576) {
    //   this.showAlertMessage("File size must be less than 1MB!. Please try again.", "danger", "exclamation-octagon");
    //   return;
    // }

    this.saveDraftValidation()
    // List of specific fields to validate
    const requiredFields = ['goal', 'tone', 'audience', 'source', 'platform', 'title', 'post_schedule_date_time'];

    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.postForm.controls[field] && this.postForm.controls[field].invalid) {
        this.postForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });

    // If any required field is invalid, show an alert and stop execution
    // if (isInvalid || !this.postForm.valid) {
    //   this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
    //   return;
    // }

    const selectedPlatforms = this.postForm.get('platform')?.value || [];

    // Twitter must be solo
    // if (selectedPlatforms.includes('Twitter') && selectedPlatforms.length > 1) {
    //   this.showAlertMessage(
    //     "Twitter is not multi-select. Please select only Twitter or remove it.",
    //     "danger",
    //     "exclamation-octagon"
    //   );
    //   return;
    // }

    // Platforms that require an image
    const requiresImage = selectedPlatforms.includes('Facebook') || selectedPlatforms.includes('Instagram');

    // Get individual image URLs from the form
    const facebookImageUrl = this.postForm.get('facebook_image_url')?.value || '';
    const instagramImageUrl = this.postForm.get('instagram_image_url')?.value || '';

    // Combine image URLs (based on selected platforms)
    const imageUrls: string[] = [];

    if (selectedPlatforms.includes('Facebook')) {
      imageUrls.push(...facebookImageUrl.split(','));
    }

    if (selectedPlatforms.includes('Instagram')) {
      imageUrls.push(...instagramImageUrl.split(','));
    }

    // Check for at least one valid (non-empty) image URL
    const hasValidImageUrl = imageUrls
      .map((url: string) => url.trim())
      .filter((url: string) => url !== '').length > 0;

    // Check if an image was selected, already present, or URL provided
    const hasImage = this.isImageSelect || this.isImageAlreadyPresent() || hasValidImageUrl;

    console.log('Image Check Debug:', {
      isImageSelect: this.isImageSelect,
      isImageAlreadyPresent: this.isImageAlreadyPresent(),
      facebook_image_url: facebookImageUrl,
      instagram_image_url: instagramImageUrl,
      hasValidImageUrl,
      hasImage,
      requiresImage
    });

    if (requiresImage && !hasImage) {
      this.isImageRequired = true;
      this.showAlertMessage(
        "Post image is required for Facebook or Instagram",
        "danger",
        "exclamation-octagon"
      );
      return;
    } else {
      this.isImageRequired = false;
    }

    if (this.isImageSelect == true) {
      const uploadTasks = [];

      const imageUploadMap: { [key in 'facebook' | 'instagram' | 'twitter' | 'linkedin']: File[] } = {
        facebook: this.facebookFiles,
        instagram: this.instagramFiles,
        twitter: this.twitterFiles,
        linkedin: this.linkedinFiles,
      };

      // 🔁 Preserve existing form values before overwriting
      const uploadedUrls: { [key: string]: string } = {
        facebook: this.postForm.get('facebook_image_url')?.value || '',
        instagram: this.postForm.get('instagram_image_url')?.value || '',
        twitter: this.postForm.get('twitter_image_url')?.value || '',
        linkedin: this.postForm.get('linkedin_image_url')?.value || '',
      };

      const uploadedUploads: { [key: string]: string } = {
        facebook: this.postForm.get('facebook_image_upload')?.value ?? this.postData.facebook_image_upload,
        instagram: this.postForm.get('instagram_image_upload')?.value ?? this.postData.instagram_image_upload,
        twitter: this.postForm.get('twitter_image_upload')?.value ?? this.postData.twitter_image_upload,
        linkedin: this.postForm.get('linkedin_image_upload')?.value ?? this.postData.linkedin_image_upload,
      };

      for (const platform in imageUploadMap) {
        const files = imageUploadMap[platform as keyof typeof imageUploadMap];
        if (files && files.length > 0) {
          uploadTasks.push(
            this.service.uploadPostImage(files, this.imgType, this.ausData.id).pipe(
              tap(response => {
                if (response && response.file_paths) {
                  const newPaths = Array.isArray(response.file_paths)
                    ? response.file_paths
                    : response.file_paths.split(',');

                  const existingUrls = uploadedUrls[platform]
                    ? uploadedUrls[platform].split(',')
                    : [];
                  const mergedUrls = [...existingUrls, ...newPaths].filter(url => url.trim() !== '');
                  uploadedUrls[platform] = mergedUrls.join(',');

                  // 🔁 Also update *_image_upload
                  const existingUploads = uploadedUploads[platform]
                    ? uploadedUploads[platform].split(',')
                    : [];
                  const mergedUploads = [...existingUploads, ...newPaths].filter(url => url.trim() !== '');
                  uploadedUploads[platform] = mergedUploads.join(',');

                  console.log(`${platform} final URLs:`, uploadedUrls[platform]);
                  console.log(`${platform} final UPLOADS:`, uploadedUploads[platform]);
                } else {
                  console.error(`${platform} upload failed: No file paths`);
                }
              }),
              catchError(error => {
                console.error(`${platform} upload failed:`, error);
                return of(null);
              })
            )
          );
        }
      }

      // If no uploads, push a dummy observable to maintain structure
      const tasksToRun = uploadTasks.length > 0 ? forkJoin(uploadTasks) : of([]); // Handle case with no uploads

      tasksToRun.subscribe({
        next: () => {
          console.log(this.postForm.value,"998");
          const formData = {
            post_title: this.postForm.value.title || "",
            schedule_by: "",
            post_goal: this.postForm.value.goal?.join(",") || "",
            tonality: this.postForm.value.tone?.join(",") || "",
            target_audience: this.postForm.value.audience?.join(",") || "",
            post_source: this.postForm.value.source || "",
            posting_platform: this.postForm.value.platform?.toString()?.join(",") || "",
            post_instructions: this.postForm.value.instructions || "",
            post_content: this.postForm.value.content || "",
            chatgpt_model: this.postForm.value.ChatGpt || "",
            post_status: this.postData.post_status,
            newsid: 0,
            generated_hashtags: "",
            posted_by: `${this.ausData.id}`,
            post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
            time_zone: this.postForm.value.time_zone || "",
            image_url: this.postForm.value.image_url || "",

            // Platform-specific uploads and content
            facebook_image_url: this.postForm.value.facebook_image_url,
            facebook_image_upload: uploadedUploads['facebook'] ? uploadedUploads['facebook'] : this.postData.facebook_image_upload,
            facebook_video_url: this.postForm.value.facebook_video_url,
            facebook_content: this.postForm.value.facebookContent || "",

            insta_image_url: this.postForm.value.instagram_image_url,
            insta_image_upload: uploadedUploads['instagram'] ? uploadedUploads['instagram'] : this.postData.insta_image_upload,
            insta_video_url: this.postForm.value.instagram_video_url,
            insta_content: this.postForm.value.instagramContent || "",

            twitter_image_url: this.postForm.value.twitter_image_url,
            twitter_image_upload: uploadedUploads['twitter'] ? uploadedUploads['twitter'] : this.postData.twitter_image_upload,
            twitter_video_url: this.postForm.value.twitter_video_url,
            twitter_content: this.postForm.value.twitterContent || "",

            linkedin_image_url: this.postForm.value.linkedin_image_url,
            linkedin_image_upload: uploadedUploads['linkedin'] ? uploadedUploads['linkedin'] : this.postData.linkedin_image_upload,
            linkedin_video_url: this.postForm.value.linkedin_video_url,
            linkedin_docs: this.linkedinDocPreview,
            linkedin_content: this.postForm.value.linkedinContent || "",

            user_id: this.ausData.id,
            user_role: this.ausData.role,
            user_email: this.ausData.email,
            user_name: this.ausData.name,
          };

          console.log("Final Form Data:", formData);

          // API call after all uploads are complete
          this.service.updatePostById(this.postId, formData).subscribe({
            next: (response) => {
              console.log(response);
              this.showAlertMessage("Post Updated successfully!", "success", "check-circle");
              setTimeout(() => {
                this.router.navigate(['/post-list']);
              }, 1000);
            },
            error: (error) => {
              console.log(error);
              this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
            }
          });
        },
        error: (uploadErr: any) => {
          console.error("Error during image upload:", uploadErr);
        }
      });
    }
    const formData = {
      post_title: this.postForm.value.title || "",
      schedule_by: "",
      post_img_url: this.postForm.value.post_img_url || "",
      post_goal: this.postForm.value.goal ? this.postForm.value.goal.join(",") : "",
      tonality: this.postForm.value.tone ? this.postForm.value.tone.join(",") : "",
      target_audience: this.postForm.value.audience ? this.postForm.value.audience.join(",") : "",
      post_source: this.postForm.value.source || "",
      posting_platform: this.postForm.value.platform ? this.postForm.value.platform.join(",") : "",
      post_instructions: this.postForm.value.instructions || "",
      post_content: this.postForm.value.content || "",
      post_status: 'Save Draft',
      newsid: 0,
      generated_hashtags: "",
      posted_by: `${this.ausData.id}`,
      post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
      time_zone: this.postForm.value.time_zone || "",
      image_url: this.postForm.value.image_url || "",
      chatgpt_model: this.postForm.value.ChatGpt || "",

      // Platform-specific uploads and content
      facebook_image_url: this.postForm.value.facebook_image_url,
      facebook_image_upload: this.postData.facebook_image_upload,
      facebook_video_url: this.postForm.value.facebook_video_url,
      facebook_content: this.postForm.value.facebookContent || "",

      insta_image_url: this.postForm.value.insta_image_url,
      insta_image_upload: this.postData.insta_image_upload,
      insta_video_url: this.postForm.value.insta_video_url,
      insta_content: this.postForm.value.instagramContent || "",

      twitter_image_url: this.postForm.value.twitter_image_url,
      twitter_image_upload: this.postData.twitter_image_upload,
      twitter_video_url: this.postForm.value.twitter_video_url,
      twitter_content: this.postForm.value.twitterContent || "",

      linkedin_image_url: this.postForm.value.linkedin_image_url,
      linkedin_image_upload: this.postData.linkedin_image_upload,
      linkedin_video_url: this.postForm.value.linkedin_video_url,
      linkedin_docs: this.linkedinDocPreview,
      linkedin_content: this.postForm.value.linkedinContent || "",

      user_id: this.ausData.id,
      user_role: this.ausData.role,
      user_email: this.ausData.email,
      user_name: this.ausData.name,
    };
    // console.log(formData)
    this.service.updatePostById(this.postId, formData).subscribe({
      next: (response) => {
        // console.log(response)
        this.showAlertMessage("Post Update successfully!", "success", "check-circle");
        setTimeout(() => {
          this.router.navigate(['/post-list']);
        }, 1000);
      },
      error: (error) => {
        console.log(error)
        this.showAlertMessage("Error Update post. Please try again.", "danger", "exclamation-octagon");
      }
    })
  }


  isFacebookImageRequired: boolean = false;
  isInstagramImageRequired: boolean = false;

  saveDraft() {
    this.saveDraftValidation()
    // List of specific fields to validate
    const requiredFields = ['goal', 'tone', 'audience', 'source', 'platform', 'title', 'post_schedule_date_time', 'facebookContent', 'instagramContent', 'twitterContent', 'linkedinContent'];
  const hasImage = this.postForm.get('facebook_image_url')?.value || this.postForm.get('instagram_image_url')?.value;
  const hasVideo = this.postForm.get('facebook_video_url')?.value || this.postForm.get('instagram_video_url')?.value;
const platform = this.selectedTab();
console.log("platform",this.selectedTab())
  if(!hasImage && !hasVideo && platform !=='twitter' && platform!=='linkedin') {
    this.showAlertMessage("Image or video are required", "danger", "exclamation-octagon");
    return; // Stop further processing if neither is present
  }
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.postForm.controls[field] && this.postForm.controls[field].invalid) {
        this.postForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });
    console.log(requiredFields,isInvalid,"1170")
        if (isInvalid) {
    return; // Exit if any fields are invalid
  }
    // If any required field is invalid, show an alert and stop execution
    // if (isInvalid || !this.postForm.valid) {
    //   this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
    //   return;
    // }

    // if (this.file.size > 1048576) {
    //   this.showAlertMessage("File size must be less than 1MB!. Please try again.", "danger", "exclamation-octagon");
    //   return;
    // }

    // const selectedPlatforms = this.postForm.get('platform')?.value || [];

    // Twitter must be solo
    // if (selectedPlatforms.includes('Twitter') && selectedPlatforms.length > 1) {
    //   this.showAlertMessage(
    //     "Twitter is not multi-select. Please select only Twitter or remove it.",
    //     "danger",
    //     "exclamation-octagon"
    //   );
    //   return;
    // }

    // Get image URLs from the form
    const facebookImageUrl = this.postForm.get('facebook_image_url')?.value?.trim() || '';
    const instagramImageUrl = this.postForm.get('instagram_image_url')?.value?.trim() || '';

    // Extract valid URLs
    const validFacebookUrls = facebookImageUrl.split(',').map((url: any) => url.trim()).filter((url: any) => url);
    const validInstagramUrls = instagramImageUrl.split(',').map((url: any) => url.trim()).filter((url: any) => url);

    // Uploaded images (via selectedImageList)
    const uploadedFacebookImages = this.selectedImageList
    const uploadedInstagramImages = this.selectedImageList

    // Existing images (if applicable)
    const hasExistingFacebookImage = this.isImageAlreadyPresent() && uploadedFacebookImages.length > 0;
    const hasExistingInstagramImage = this.isImageAlreadyPresent() && uploadedInstagramImages.length > 0;

    // Platform-specific image check
    const hasFacebookImage =
      validFacebookUrls.length > 0 || uploadedFacebookImages.length > 0 || hasExistingFacebookImage;

    const hasInstagramImage =
      validInstagramUrls.length > 0 || uploadedInstagramImages.length > 0 || hasExistingInstagramImage;


    // Track missing
    // const missingPlatforms: string[] = [];
    // if (selectedPlatforms.includes('Facebook') && !hasFacebookImage) {
    //   missingPlatforms.push('Facebook');
    // }
    // if (selectedPlatforms.includes('Instagram') && !hasInstagramImage) {
    //   missingPlatforms.push('Instagram');
    // }

    // if (missingPlatforms.length > 0) {
    //   this.isImageRequired = true;
    //   this.showAlertMessage(
    //     `Post image is required for: ${missingPlatforms.join(', ')}`,
    //     "danger",
    //     "exclamation-octagon"
    //   );
    //   return;
    // } else {
    //   this.isImageRequired = false;
    // }



    // in update but image not select periovious image is save then
    if (this.isUpdate == true && this.isImageSelect == false && this.isDoc == false) {
      const formData = {
        post_title: this.postForm.value.title || "",
        schedule_by: "",
        post_img_url: this.postForm.value.post_img_url || "",
        post_goal: this.postForm.value.goal ? this.postForm.value.goal.join(",") : "",
        tonality: this.postForm.value.tone ? this.postForm.value.tone.join(",") : "",
        target_audience: this.postForm.value.audience ? this.postForm.value.audience.join(",") : "",
        post_source: this.postForm.value.source || "",
        posting_platform: this.postForm.value.platform ? this.postForm.value.platform.join(",") : "",
        post_instructions: this.postForm.value.instructions || "",
        post_content: this.postForm.value.content || "",
        post_status: 'Save Draft',
        newsid: 0,
        generated_hashtags: "",
        posted_by: `${this.ausData.id}`,
        post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
        time_zone: this.postForm.value.time_zone || "",
        image_url: this.postForm.value.image_url || "",
        chatgpt_model: this.postForm.value.ChatGpt || "",

        // Platform-specific uploads and content
        facebook_image_url: this.postForm.value.facebook_image_url,
        facebook_image_upload: this.postForm.value.facebook_video_url?"":this.postData.facebook_image_upload,
        facebook_video_url: this.postForm.value.facebook_video_url,
        facebook_content: this.postForm.value.facebookContent || "",

        insta_image_url: this.postForm.value.instagram_image_url,
        insta_image_upload: this.postForm.value.instagram_video_url?"":this.postData.insta_image_upload,
        insta_video_url: this.postForm.value.instagram_video_url,
        insta_content: this.postForm.value.instagramContent || "",

        twitter_image_url: this.postForm.value.twitter_image_url,
        twitter_image_upload: this.postForm.value.twitter_video_url?"":this.postData.twitter_image_upload,
        twitter_video_url: this.postForm.value.twitter_video_url,
        twitter_content: this.postForm.value.twitterContent || "",

        linkedin_image_url: this.postForm.value.linkedin_image_url,
        linkedin_image_upload: this.postData.linkedin_image_upload,
        linkedin_video_url: this.postForm.value.linkedin_video_url,
        linkedin_docs: this.linkedinDocPreview,
        linkedin_content: this.postForm.value.linkedinContent || "",

        user_id: this.ausData.id,
        user_role: this.ausData.role,
        user_email: this.ausData.email,
        user_name: this.ausData.name,
      };
      console.log("Final Form Data:", formData);
      // API call after all validations pass
      this.service.updatePostById(this.postId, formData).subscribe({
        next: (res) => {
          this.showAlertMessage("Post saved successfully!", "success", "check-circle");
          setTimeout(() => {
            this.router.navigate(['/post-list']);
          }, 1000);
        },
        error: (error) => {
          this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
        }
      });
      // when the image select for upload check validation works
    } else if (this.isImageSelect == true && this.isUpdate == false) {

      if (this.file?.size > 1048576) {
        this.showAlertMessage("File size must be less than 1MB!. Please try again.", "danger", "exclamation-octagon");
        return;
      }
      const uploadTasks = [];

      const imageUploadMap: { [key in 'facebook' | 'instagram' | 'twitter' | 'linkedin']: File[] } = {
        facebook: this.facebookFiles,
        instagram: this.instagramFiles,
        twitter: this.twitterFiles,
        linkedin: this.linkedinFiles,
      };

      const uploadedUrls: { [key: string]: string | null } = {
        facebook: null,
        instagram: null,
        twitter: null,
        linkedin: null,
      };

      // Loop through each platform and add its upload observable to the task list if files exist
      for (const platform in imageUploadMap) {
        const files = imageUploadMap[platform as keyof typeof imageUploadMap];
        if (files && files.length > 0) {
          uploadTasks.push(
            this.service.uploadPostImage(files, this.imgType, this.ausData.id).pipe(
              tap(response => {
                uploadedUrls[platform] = response.file_paths;
                console.log(`${platform} image uploaded:`, response.file_paths);
              })
            )
          );
        }
      }

      // If no uploads, push a dummy observable to maintain structure
      const tasksToRun = uploadTasks.length > 0 ? forkJoin(uploadTasks) : forkJoin([]);

      tasksToRun.subscribe({
        next: () => {
          console.log("1324", this.postForm.value )
          const formData = {
            post_title: this.postForm.value.title || "",
            schedule_by: "",
            post_goal: this.postForm.value.goal?.join(",") || "",
            tonality: this.postForm.value.tone?.join(",") || "",
            target_audience: this.postForm.value.audience?.join(",") || "",
            post_source: this.postForm.value.source || "",
            posting_platform: this.postForm.value?.platform?this.postForm.value?.platform?.join(","):"",
            post_instructions: this.postForm.value.instructions || "",
            post_content: this.postForm.value.content || "",
            chatgpt_model: this.postForm.value.ChatGpt || "",
            post_status: 'Save Draft',
            newsid: 0,
            generated_hashtags: "",
            posted_by: `${this.ausData.id}`,
            post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
            time_zone: this.postForm.value.time_zone || "",
            image_url: this.postForm.value.image_url || "",

            // Platform-specific uploads and content
            facebook_image_url: this.postForm.value.facebook_image_url,
            facebook_image_upload: uploadedUrls['facebook'],
            facebook_video_url: this.postForm.value.facebook_video_url,
            facebook_content: this.postForm.value.facebookContent || "",

            insta_image_url: this.postForm.value.instagram_image_url,
            insta_image_upload: uploadedUrls['instagram'],
            insta_video_url: this.postForm.value.instagram_video_url,
            insta_content: this.postForm.value.instagramContent || "",

            twitter_image_url: this.postForm.value.twitter_image_url,
            twitter_image_upload: uploadedUrls['twitter'],
            twitter_video_url: this.postForm.value.twitter_video_url,
            twitter_content: this.postForm.value.twitterContent || "",

            linkedin_image_url: this.postForm.value.linkedin_image_url,
            linkedin_image_upload: uploadedUrls['linkedin'],
            linkedin_video_url: this.postForm.value.linkedin_video_url,
            linkedin_docs: this.linkedinDocPreview,
            linkedin_content: this.postForm.value.linkedinContent || "",

            user_id: this.ausData.id,
            user_role: this.ausData.role,
            user_email: this.ausData.email,
            user_name: this.ausData.name,
          };

          console.log("Final Form Data:", formData);

          // API call after all uploads are complete
          this.service.addPostData(formData).subscribe({
            next: (response) => {
              console.log(response)
              this.showAlertMessage("Post saved successfully!", "success", "check-circle");
              setTimeout(() => {
                this.router.navigate(['/post-list']);
              }, 1000);
            },
            error: (error) => {
              console.log(error)
              this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
            }
          });
        },
        error: (uploadErr: any) => {
          console.error("Error during image upload:", uploadErr);
        }
      });
    } else if (this.isImageSelect == false && this.isUpdate == false && this.isDoc == false) {
      // when the image not select for upload send null
      const formData = {
        post_title: this.postForm.value.title || "",
        schedule_by: "",
        post_img_url: "",
        post_goal: this.postForm.value.goal ? this.postForm.value.goal.join(",") : "",
        tonality: this.postForm.value.tone ? this.postForm.value.tone.join(",") : "",
        target_audience: this.postForm.value.audience ? this.postForm.value.audience.join(",") : "",
        post_source: this.postForm.value.source || "",
        posting_platform: this.postForm.value.platform ? this.postForm.value.platform.join(",") : "",
        post_instructions: this.postForm.value.instructions || "",
        post_content: this.postForm.value.content || "",
        post_status: 'Save Draft',
        chatgpt_model: this.postForm.value.ChatGpt || "",
        newsid: 0,
        generated_hashtags: "",
        posted_by: `${this.ausData.id}`,
        post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
        time_zone: this.postForm.value.time_zone || "",
        image_url: this.postForm.value.image_url || "",


        // Platform-specific uploads and content
        facebook_image_url: this.postForm.value.facebook_image_url,
        facebook_image_upload: this.postForm.value.facebook_video_url?"":this.postForm.value.facebook_image_upload,
        facebook_video_url: this.postForm.value.facebook_video_url,
        facebook_content: this.postForm.value.facebookContent || "",

        insta_image_url: this.postForm.value.instagram_image_url,
        insta_image_upload: this.postForm.value.instagram_video_url?"":this.postForm.value.instagram_image_upload,
        insta_video_url: this.postForm.value.instagram_video_url,
        insta_content: this.postForm.value.instagramContent || "",

        twitter_image_url: this.postForm.value.twitter_image_url,
        twitter_image_upload:  this.postForm.value.twitter_video_url?"":this.postForm.value.twitter_image_upload,
        twitter_video_url: this.postForm.value.twitter_video_url,
        twitter_content: this.postForm.value.twitterContent || "",

        linkedin_image_url: this.postForm.value.linkedin_image_url,
        linkedin_image_upload: this.postForm.value.linkedin_video_url?"":this.postForm.value.linkedin_image_upload,
        linkedin_video_url: this.postForm.value.linkedin_video_url,
        linkedin_docs: this.linkedinDocPreview,
        linkedin_content: this.postForm.value.linkedinContent || "",


        user_id: this.ausData.id,
        user_role: this.ausData.role,
        user_email: this.ausData.email,
        user_name: this.ausData.name,
      };
      console.log("Final Form Data:", formData);
      // API call after all validations pass
      this.service.addPostData(formData).subscribe({
        next: (res) => {
          this.showAlertMessage("Post saved successfully!", "success", "check-circle");
          setTimeout(() => {
            this.router.navigate(['/post-list']);
          }, 1000);
        },
        error: (error) => {
          this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
        }
      });
    } else if (this.isImageSelect == true && this.isUpdate == true && this.isDoc == false) {
      // if (this.file?.size > 1048576) {
      //   this.showAlertMessage("File size must be less than 1MB!. Please try again.", "danger", "exclamation-octagon");
      //   return;
      // }

      // console.log("hi")
      const uploadTasks: any[] = [];

      const imageUploadMap: { [key in 'facebook' | 'instagram' | 'twitter' | 'linkedin']: File[] } = {
        facebook: this.facebookFiles,
        instagram: this.instagramFiles,
        twitter: this.twitterFiles,
        linkedin: this.linkedinFiles,
      };

      const uploadedUrls: { [key: string]: string } = {
        facebook: this.postForm.get('facebook_image_url')?.value || '',
        instagram: this.postForm.get('instagram_image_url')?.value || '',
        twitter: this.postForm.get('twitter_image_url')?.value || '',
        linkedin: this.postForm.get('linkedin_image_url')?.value || '',
      };

      const uploadedUploads: { [key: string]: string } = {
        facebook: this.postForm.get('facebook_image_upload')?.value || '',
        instagram: this.postForm.get('instagram_image_upload')?.value || '',
        twitter: this.postForm.get('twitter_image_upload')?.value || '',
        linkedin: this.postForm.get('linkedin_image_upload')?.value || '',
      };

      for (const platform in imageUploadMap) {
        const files = imageUploadMap[platform as keyof typeof imageUploadMap];
        if (files && files.length > 0) {
          uploadTasks.push(
            this.service.uploadPostImage(files, this.imgType, this.ausData.id).pipe(
              tap(response => {
                console.log(response)
                if (response && response.file_paths) {
                  const newPaths = Array.isArray(response.file_paths)
                    ? response.file_paths
                    : response.file_paths.split(',');

                  const existingUrls = uploadedUrls[platform]
                    ? uploadedUrls[platform].split(',').map(u => u.trim()).filter(u => u)
                    : [];

                  const mergedUrls = [...existingUrls, ...newPaths]
                    .map(url => url.trim())
                    .filter(url => url && url.length > 5);

                  uploadedUrls[platform] = mergedUrls.join(',');

                  const existingUploads = uploadedUploads[platform]
                    ? uploadedUploads[platform].split(',').map(u => u.trim()).filter(u => u)
                    : [];

                  const mergedUploads = [...existingUploads, ...newPaths]
                    .map(url => url.trim())
                    .filter(url => url && url.length > 5);

                  uploadedUploads[platform] = mergedUploads.join(',');

                  console.log(`${platform} final URLs:`, uploadedUrls[platform]);
                  console.log(`${platform} final UPLOADS:`, uploadedUploads[platform]);
                } else {
                  console.error(`${platform} upload failed: No file paths`);
                }
              }),
              catchError(error => {
                console.error(`${platform} upload failed:`, error);
                return of(null);
              })
            )
          );
        }
      }

      forkJoin(uploadTasks).subscribe(() => {
        this.postForm.patchValue({
          facebook_image_url: uploadedUrls['facebook'],
          instagram_image_url: uploadedUrls['instagram'],
          twitter_image_url: uploadedUrls['twitter'],
          linkedin_image_url: uploadedUrls['linkedin'],
          facebook_image_upload: uploadedUploads['facebook'],
          instagram_image_upload: uploadedUploads['instagram'],
          twitter_image_upload: uploadedUploads['twitter'],
          linkedin_image_upload: uploadedUploads['linkedin'],
        });

        const formData = {
          post_title: this.postForm.value.title || "",
          schedule_by: "",
          post_goal: this.postForm.value.goal?.join(",") || "",
          tonality: this.postForm.value.tone?.join(",") || "",
          target_audience: this.postForm.value.audience?.join(",") || "",
          post_source: this.postForm.value.source || "",
          posting_platform: this.postForm.value.platform?.join(",") || "",
          post_instructions: this.postForm.value.instructions || "",
          post_content: this.postForm.value.content || "",
          chatgpt_model: this.postForm.value.ChatGpt || "",
          post_status: 'Save Draft',
          newsid: 0,
          generated_hashtags: "",
          posted_by: `${this.ausData.id}`,
          post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
          time_zone: this.postForm.value.time_zone || "",
          image_url: this.postForm.value.image_url || "",

          facebook_image_url: this.postForm.value.facebook_image_url,
          facebook_image_upload: uploadedUploads['facebook'] ? uploadedUploads['facebook'] : this.postData.facebook_image_upload,
          facebook_video_url: this.postForm.value.facebook_video_url,
          facebook_content: this.postForm.value.facebookContent || "",

          insta_image_url: this.postForm.value.insta_image_url,
          insta_image_upload: uploadedUploads['instagram'] ? uploadedUploads['instagram'] : this.postData.insta_image_upload,
          insta_video_url: this.postForm.value.instagram_video_url,
          insta_content: this.postForm.value.instagramContent || "",

          twitter_image_url: this.postForm.value.twitter_image_url,
          twitter_image_upload: uploadedUploads['twitter'] ? uploadedUploads['twitter'] : this.postData.twitter_image_upload,
          twitter_video_url: this.postForm.value.twitter_video_url,
          twitter_content: this.postForm.value.twitterContent || "",

          linkedin_image_url: this.postForm.value.linkedin_image_url,
          linkedin_image_upload: uploadedUploads['linkedin'] ? uploadedUploads['linkedin'] : this.postData.linkedin_image_upload,
          linkedin_video_url: this.postForm.value.linkedin_video_url,
          linkedin_docs: this.linkedinDocPreview,
          linkedin_content: this.postForm.value.linkedinContent || "",

          user_id: this.ausData.id,
          user_role: this.ausData.role,
          user_email: this.ausData.email,
          user_name: this.ausData.name,
        };

        console.log("Final Form Data:", formData);

        this.service.updatePostById(this.postId, formData).subscribe({
          next: (response) => {
            console.log(response);
            this.showAlertMessage("Post saved successfully!", "success", "check-circle");
            setTimeout(() => {
              this.router.navigate(['/post-list']);
            }, 1000);
          },
          error: (error) => {
            console.log(error);
            this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
          }
        });
      });
      // for document
    } else if (this.isImageSelect == false && this.isUpdate == true && this.isDoc == true) {
      this.service.uploadDocument(this.ausData.id, this.postId, 'post', this.linkedinDocumentFile).subscribe({
        next: (response) => {
          console.log(response)
          const linkedDocs = response.file_name;

          const formData = {
            post_title: this.postForm.value.title || "",
            schedule_by: "",
            post_goal: this.postForm.value.goal?.join(",") || "",
            tonality: this.postForm.value.tone?.join(",") || "",
            target_audience: this.postForm.value.audience?.join(",") || "",
            post_source: this.postForm.value.source || "",
            posting_platform: this.postForm.value.platform?.join(",") || "",
            post_instructions: this.postForm.value.instructions || "",
            post_content: this.postForm.value.content || "",
            chatgpt_model: this.postForm.value.ChatGpt || "",
            post_status: 'Save Draft',
            newsid: 0,
            generated_hashtags: "",
            posted_by: `${this.ausData.id}`,
            post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
            time_zone: this.postForm.value.time_zone || "",
            image_url: this.postForm.value.image_url || "",

            facebook_image_url: this.postForm.value.facebook_image_url,
            facebook_image_upload: this.postForm.value.facebook_image_upload,
            facebook_video_url: this.postForm.value.facebook_video_url,
            facebook_content: this.postForm.value.facebookContent || "",

            insta_image_url: this.postForm.value.insta_image_url,
            insta_image_upload: this.postForm.value.insta_image_upload,
            insta_video_url: this.postForm.value.instagram_video_url,
            insta_content: this.postForm.value.instagramContent || "",

            twitter_image_url: this.postForm.value.twitter_image_url,
            twitter_image_upload: this.postForm.value.twitter_image_upload,
            twitter_video_url: this.postForm.value.twitter_video_url,
            twitter_content: this.postForm.value.twitterContent || "",

            linkedin_image_url: this.postForm.value.linkedin_image_url,
            linkedin_image_upload:this.postForm.value.linkedin_image_upload,
            linkedin_video_url: this.postForm.value.linkedin_video_url,
            linkedin_docs: linkedDocs,
            linkedin_content: this.postForm.value.linkedinContent || "",

            user_id: this.ausData.id,
            user_role: this.ausData.role,
            user_email: this.ausData.email,
            user_name: this.ausData.name,
          };

          console.log("Final Form Data:", formData);

          this.service.updatePostById(this.postId, formData).subscribe({
            next: (response) => {
              console.log(response);
              this.showAlertMessage("Post saved successfully!", "success", "check-circle");
              setTimeout(() => {
                this.router.navigate(['/post-list']);
              }, 1000);
            },
            error: (error) => {
              console.log(error);
              this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
            }
          });


        },
        error: (error) => {
          console.log(error)
        }
      })
    }
  }


  schedulePost() {
    this.saveDraftValidation()
    // List of specific fields to validate
    const requiredFields = ['goal', 'tone', 'audience', 'source', 'platform', 'title', 'post_schedule_date_time'];
//      const hasImage = this.postForm.get('facebook_image_url')?.value || this.postForm.get('instagram_image_url')?.value;
//   const hasVideo = this.postForm.get('facebook_video_url')?.value || this.postForm.get('instagram_video_url')?.value;
// const platform = this.selectedTab();
// console.log("platform",this.selectedTab())
//   if(!hasImage && !hasVideo && platform !=='twitter' && platform!=='linkedin') {
//     this.showAlertMessage("Image or video are required", "danger", "exclamation-octagon");
//     return; // Stop further processing if neither is present
//   }
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.postForm.controls[field] && this.postForm.controls[field].invalid) {
        this.postForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });
        console.log(this.postForm.value,"1980", isInvalid);
    // If any required field is invalid, show an alert and stop execution
    if (isInvalid) {
      console.log(this.postForm.value,"1982", isInvalid);
      this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
      // console.log('Some required fields are invalid, stopping API call.');
      return;
    }

    // const selectedPlatforms = this.postForm.get('platform')?.value || [];
    // console.log("Selected Platforms:", selectedPlatforms);
     const selectedPlatforms = this.selectedTab();
console.log("platform",this.selectedTab())
    // Twitter must be solo
    // if (selectedPlatforms.includes('Twitter') && selectedPlatforms.length > 1) {
    //   this.showAlertMessage(
    //     "Twitter is not multi-select. Please select only Twitter or remove it.",
    //     "danger",
    //     "exclamation-octagon"
    //   );
    //   return;
    // }

    // Platforms that require an image
    const requiresImage = selectedPlatforms.includes('facebook') || selectedPlatforms.includes('instagram');

    // Get individual image URLs from the form
    const facebookImageUrl = this.postForm.get('facebook_image_url')?.value || '';
    const instagramImageUrl = this.postForm.get('instagram_image_url')?.value || '';

    // Combine image URLs (based on selected platforms)
    const imageUrls: string[] = [];

    if (selectedPlatforms.includes('facebook')) {
      imageUrls.push(...facebookImageUrl.split(','));
    }

    if (selectedPlatforms.includes('instagram')) {
      imageUrls.push(...instagramImageUrl.split(','));
    }

    // Check for at least one valid (non-empty) image URL
    const hasValidImageUrl = imageUrls
      .map((url: string) => url.trim())
      .filter((url: string) => url !== '').length > 0;

    // Check if an image was selected, already present, or URL provided
    const hasImage = this.isImageSelect || this.isImageAlreadyPresent() || hasValidImageUrl;

    console.log('Image Check Debug:', {
      isImageSelect: this.isImageSelect,
      isImageAlreadyPresent: this.isImageAlreadyPresent(),
      facebook_image_url: facebookImageUrl,
      instagram_image_url: instagramImageUrl,
      hasValidImageUrl,
      hasImage,
      requiresImage
    });

    if (requiresImage && !hasImage) {
      this.isImageRequired = true;
      this.showAlertMessage(
        "Post image is required for Facebook or Instagram",
        "danger",
        "exclamation-octagon"
      );
      return;
    } else {
      this.isImageRequired = false;
    }


    // if (this.file?.size > 1048576) {
    //   this.showAlertMessage("File size must be less than 1MB!. Please try again.", "danger", "exclamation-octagon");
    //   return;
    // }

    if (this.isUpdate == true && this.isImageSelect == false && this.isDoc == false) {
      const formData = {
        post_title: this.postForm.value.title || "",
        schedule_by: this.postForm.value.scheduleDate || "",
        post_img_url: this.postForm.value.post_img_url || "",
        post_goal: this.postForm.value.goal ? this.postForm.value.goal.join(",") : "",
        tonality: this.postForm.value.tone ? this.postForm.value.tone.join(",") : "",
        target_audience: this.postForm.value.audience ? this.postForm.value.audience.join(",") : "",
        post_source: this.postForm.value.source || "",
        posting_platform: this.postForm.value.platform ? this.postForm.value.platform.join(",") : "",
        post_instructions: this.postForm.value.instructions || "",
        post_content: this.postForm.value.content || "",
        post_status: 'Schedule Post',
        newsid: 0,
        generated_hashtags: "",
        chatgpt_model: this.postForm.value.ChatGpt || "",
        posted_by: `${this.ausData.id}` || null,
        post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
        time_zone: this.postForm.value.time_zone || "",
        image_url: this.postForm.value.image_url || "",
        user_id: this.ausData.id,
        user_role: this.ausData.role,
        user_email: this.ausData.email,
        user_name: this.ausData.name,

            // Platform-specific uploads and content
        facebook_image_url: this.postForm.value.facebook_image_url,
        facebook_image_upload: this.postForm.value.facebook_video_url?"":this.postData.facebook_image_upload,
        facebook_video_url: this.postForm.value.facebook_video_url,
        facebook_content: this.postForm.value.facebookContent || "",

        insta_image_url: this.postForm.value.instagram_image_url,
        insta_image_upload: this.postForm.value.instagram_video_url?"":this.postData.insta_image_upload,
        insta_video_url: this.postForm.value.instagram_video_url,
        insta_content: this.postForm.value.instagramContent || "",

        twitter_image_url: this.postForm.value.twitter_image_url,
        twitter_image_upload: this.postForm.value.twitter_video_url?"":this.postData.twitter_image_upload,
        twitter_video_url: this.postForm.value.twitter_video_url,
        twitter_content: this.postForm.value.twitterContent || "",

        linkedin_image_url: this.postForm.value.linkedin_image_url,
        linkedin_image_upload: this.postData.linkedin_image_upload,
        linkedin_video_url: this.postForm.value.linkedin_video_url,
        linkedin_docs: this.linkedinDocPreview,
        linkedin_content: this.postForm.value.linkedinContent || "",

      };
      // console.log("Final Form Data:", formData);
      console.log(formData,"2106")
      // API call after all validations pass
      this.service.updatePostById(this.postId, formData).subscribe({
        next: (res) => {
          this.showAlertMessage("Schedule Post successfully!", "success", "check-circle");
          setTimeout(() => {
            this.router.navigate(['/post-list']);
          }, 1000);
        },
        error: (error) => {
          this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
        }
      });
    } else if (this.isImageSelect == true && this.isUpdate == false) {

      this.service.uploadPostImage(this.selectedFiles, this.imgType, this.ausData.id).subscribe({
        next: (response) => {
          // console.log(response.file_path)
          this.editableImageUrl = response.file_paths; // Extract filename
          // console.log(this.editableImageUrl); // Output: linked_IZ6CbU.png

          const formData = {
            post_title: this.postForm.value.title || "",
            schedule_by: this.postForm.value.scheduleDate || "",
            post_img_url: this.editableImageUrl ? this.editableImageUrl : this.postForm.value.post_img_url || "",
            post_goal: this.postForm.value.goal ? this.postForm.value.goal.join(",") : "",
            tonality: this.postForm.value.tone ? this.postForm.value.tone.join(",") : "",
            target_audience: this.postForm.value.audience ? this.postForm.value.audience.join(",") : "",
            post_source: this.postForm.value.source || "",
            posting_platform: this.postForm.value.platform ? this.postForm.value.platform.join(",") : "",
            post_instructions: this.postForm.value.instructions || "",
            post_content: this.postForm.value.content || "",
            chatgpt_model: this.postForm.value.ChatGpt || "",
            post_status: 'Schedule Post',
            newsid: 0,
            generated_hashtags: "",
            posted_by: `${this.ausData.id}` || null,
            post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
            time_zone: this.postForm.value.time_zone || "",
            image_url: this.postForm.value.image_url || "",
            user_id: this.ausData.id,
            user_role: this.ausData.role,
            user_email: this.ausData.email,
            user_name: this.ausData.name,
          };
          // console.log("Final Form Data:", formData);
          // console.log(formData)
          // API call after all validations pass
          this.service.addPostData(formData).subscribe({
            next: (res) => {
              this.showAlertMessage("Schedule Post successfully!", "success", "check-circle");
              setTimeout(() => {
                this.router.navigate(['/post-list']);
              }, 1000);
            },
            error: (error) => {
              this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
            }
          });
        },
        error: (err) => {
          console.log(err)
        },
      });
    } else if (this.isImageSelect == false && this.isUpdate == false) {

      const formData = {
        post_title: this.postForm.value.title || "",
        schedule_by: this.postForm.value.scheduleDate || "",
        post_img_url: "",
        post_goal: this.postForm.value.goal ? this.postForm.value.goal.join(",") : "",
        tonality: this.postForm.value.tone ? this.postForm.value.tone.join(",") : "",
        target_audience: this.postForm.value.audience ? this.postForm.value.audience.join(",") : "",
        post_source: this.postForm.value.source || "",
        posting_platform: this.postForm.value.platform ? this.postForm.value.platform.join(",") : "",
        post_instructions: this.postForm.value.instructions || "",
        post_content: this.postForm.value.content || "",
        chatgpt_model: this.postForm.value.ChatGpt || "",
        post_status: 'Schedule Post',
        newsid: 0,
        generated_hashtags: "",
        posted_by: `${this.ausData.id}` || null,
        post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
        time_zone: this.postForm.value.time_zone || "",
        image_url: this.postForm.value.image_url || "",
        user_id: this.ausData.id,
        user_role: this.ausData.role,
        user_email: this.ausData.email,
        user_name: this.ausData.name,
      };
      // console.log("Final Form Data:", formData);
      // console.log(formData)
      // API call after all validations pass
      this.service.addPostData(formData).subscribe({
        next: (res) => {
          this.showAlertMessage("Schedule Post successfully!", "success", "check-circle");
          setTimeout(() => {
            this.router.navigate(['/post-list']);
          }, 1000);
        },
        error: (error) => {
          this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
        }
      });
    }
  }

  isImageAlreadyPresent(): boolean {
    return (
      !!this.facebookImageUrl ||
      !!this.instagramImageUrl ||
      !!this.postForm.value.facebook_image_upload ||
      !!this.postForm.value.instagram_image_upload
    );
  }

  // checkAndOpenImage(imageName: any) {
  //   if (!imageName) {
  //     this.showAlertMessage("No image selected", "danger", "exclamation-octagon");
  //     return;
  //   }

  //   const imageData = {
  //     image_name_with_type: imageName,
  //     image_category: 'post'
  //   };

  //   this.service.checkImageIsPresent(imageData).subscribe({
  //     next: (response) => {
  //       if (response.message === "Image exists") {
  //         const imageUrl = `${environment.postImageUrl}/${imageName}`;
  //         window.open(imageUrl, '_blank');
  //       } else {
  //         this.showAlertMessage("Selected image not present", "danger", "exclamation-octagon");
  //       }
  //     },
  //     error: (error) => {
  //       // console.error("Error checking image:", error);
  //       this.showAlertMessage(error?.error?.detail || "An error occurred", "danger", "exclamation-octagon");
  //     }
  //   });
  // }

  checkAndOpenImage(imageName: any) {
    console.log(imageName)
    if (!imageName) {
      this.showAlertMessage("No image selected", "danger", "exclamation-octagon");
      return;
    }

    // Extract only the filename(s)
    let cleanImageNames = imageName.split('/').pop()?.split(',') || [];

    cleanImageNames.forEach((image: string) => {
      const imageData = {
        image_name_with_type: image.trim(),
        image_category: 'post'
      };

      this.service.checkImageIsPresent(imageData).subscribe({
        next: (response) => {
          if (response.message === "Image exists") {
            const imageUrl = `${environment.postImageUrl}/${image.trim()}`;
            window.open(imageUrl, '_blank');
          } else {
            this.showAlertMessage(`Image "${image.trim()}" not found`, "danger", "exclamation-octagon");
          }
        },
        error: (error) => {
          this.showAlertMessage(error?.error?.detail || `Error checking image "${image.trim()}"`, "danger", "exclamation-octagon");
        }
      });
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

  onSourceChange(event: Event) {
    const selectedValue = (event.target as HTMLSelectElement).value;
    const selectedSource = this.postSources.find(source => source.param_value === selectedValue);

    if (selectedSource) {
      console.log('Selected paraid:', selectedSource.paraid);
      this.selectedParaid = selectedSource.paraid; // Store the selected paraid if needed
    }
    this.autoSelectValue = [];
    this.selectedParameterData.forEach((x: any) => {
      if (x.sourceIndex == this.selectedParaid) {
        this.autoSelectValue.push(x.param_value)
      }
    })
    this.filterData = []

    this.filterData = [...new Set(this.autoSelectValue.flatMap(value => value.split(',').map(Number)))]
    // console.log(this.filterData)

    this.parameterDataById = this.parameters
      .filter((param: any) => this.filterData.includes(param.paraid)) // Filter based on paraid
      .reduce((acc: any[], curr: any) => {
        // Find existing param_type in accumulator
        const existing = acc.find(item => item.param_type === curr.param_type);
        if (existing) {
          // Append param_value to existing param_type with a comma separator
          existing.param_value += `, ${curr.param_value}`;
        } else {
          // If not found, add new entry
          acc.push({
            param_type: curr.param_type,
            param_value: curr.param_value
          });
        }

        return acc;
      }, []);

    console.log(this.parameterDataById)

    if (this.parameterDataById && this.parameterDataById.length > 0) {
      this.parameterDataById.map((x: any) => {
        if (x.param_type === 'goal') {
          this.postForm.patchValue({
            goal: x.param_value.split(',').map((item: any) => item.trim())
          })
        } else if (x.param_type === 'audience') {
          this.postForm.patchValue({
            audience: x.param_value.split(',').map((item: any) => item.trim())
          })
        } else if (x.param_type === 'platform') {
          this.postForm.patchValue({
            platform: x.param_value.split(',').map((item: any) => item.trim())
          })
        } else if (x.param_type === 'tone') {
          this.postForm.patchValue({
            tone: x.param_value.split(',').map((item: any) => item.trim())
          })
        }
      })
    } else {
      // Set default values if parameterDataById is empty
      this.postForm.patchValue({
        goal: [],
        audience: [],
        platform: [],
        tone: [],
      });
    }
  }

  // getAllParameters() {
  //   this.service.getAllParameters().subscribe({
  //     next: (res: any) => {
  //       this.parameters = res;

  //       // Reset existing lists before assigning new values
  //       this.postSources = [];
  //       this.goals = [];
  //       this.audiences = [];
  //       this.tones = [];
  //       this.platForms = [];
  //       this.timezones = [];
  //       this.autoSelectValue = [];
  //       this.selectedParameterData = [];
  //       this.autoSelectParams = {}; // Store auto_select parameters
  //       this.autoSelectValue = [];

  //       this.parameters.forEach((param) => {
  //         if (param.param_type.startsWith('auto_select')) {
  //           if (!this.autoSelectParams[param.param_type]) {
  //             this.autoSelectParams[param.param_type] = [];
  //           }
  //           this.autoSelectParams[param.param_type].push(param);
  //           const parts = param.param_type.split("_");
  //           const sourceIndex = parts[parts.length - 2];

  //           this.selectedParameterData.push({
  //             param_type: param.param_type,
  //             param_value: param.param_value,
  //             sourceIndex: sourceIndex
  //           })
  //           console.log(this.postSources)

  //           const newsArticleId = this.parameters.find(param => param.param_value === 'News Article')?.paraid;
  //           const eventsId = this.parameters.find(param => param.param_value === 'Events')?.paraid;

  //           if (this.event) {
  //             this.autoSelectValue = []
  //             this.selectedParameterData.forEach((x: any) => {
  //               if (x.sourceIndex == eventsId) {
  //                 this.autoSelectValue.push(x.param_value)
  //               }
  //             })
  //           } else if (this.article) {
  //             this.autoSelectValue = []
  //             this.selectedParameterData.forEach((x: any) => {
  //               if (x.sourceIndex == newsArticleId) {
  //                 this.autoSelectValue.push(x.param_value)
  //               }
  //             })
  //           }
  //           // console.log(this.autoSelectValue)
  //           this.filterData = []

  //           this.filterData = [...new Set(this.autoSelectValue.flatMap(value => value.split(',').map(Number)))]
  //           // console.log(this.filterData)

  //           this.parameterDataById = this.parameters
  //             .filter((param: any) => this.filterData.includes(param.paraid)) // Filter based on paraid
  //             .reduce((acc: any[], curr: any) => {
  //               // Find existing param_type in accumulator
  //               const existing = acc.find(item => item.param_type === curr.param_type);
  //               if (existing) {
  //                 // Append param_value to existing param_type with a comma separator
  //                 existing.param_value += `, ${curr.param_value}`;
  //               } else {
  //                 // If not found, add new entry
  //                 acc.push({
  //                   param_type: curr.param_type,
  //                   param_value: curr.param_value
  //                 });
  //               }

  //               return acc;
  //             }, []);

  //           // console.log(this.parameterDataById)
  //           if (this.parameterDataById && this.parameterDataById.length > 0) {
  //             this.parameterDataById.map((x: any) => {
  //               if (x.param_type === 'goal') {
  //                 this.postForm.patchValue({
  //                   goal: x.param_value.split(',').map((item: any) => item.trim())
  //                 })
  //               } else if (x.param_type === 'audience') {
  //                 this.postForm.patchValue({
  //                   audience: x.param_value.split(',').map((item: any) => item.trim())
  //                 })
  //               } else if (x.param_type === 'platform') {
  //                 this.postForm.patchValue({
  //                   platform: x.param_value.split(',').map((item: any) => item.trim())
  //                 })
  //               } else if (x.param_type === 'tone') {
  //                 this.postForm.patchValue({
  //                   tone: x.param_value.split(',').map((item: any) => item.trim())
  //                 })
  //               }
  //             })
  //           }
  //         } else {
  //           // Categorize other parameters
  //           switch (param.param_type) {
  //             case 'source':
  //               this.postSources.push(param);
  //               break;
  //             case 'goal':
  //               this.goals.push(param);
  //               break;
  //             case 'audience':
  //               this.audiences.push(param);
  //               break;
  //             case 'tone':
  //               this.tones.push(param);
  //               break;
  //             case 'platform':
  //               this.platForms.push(param);
  //               break;
  //             case 'timeZone':
  //               this.timezones.push(param);
  //               break;
  //           }
  //         }
  //       });
  //       console.log('Auto Select Params:', this.autoSelectParams);


  //     },
  //     error: (error) => {
  //       this.errorMessage = 'Failed to load parameters. Please try again later. ' + error;
  //     },
  //   });
  // }

  getAllParameters() {
    this.service.getAllParameters().subscribe({
      next: (res: any) => {
        this.parameters = res;

        // Initialize arrays
        this.postSources = [];
        this.goals = [];
        this.audiences = [];
        this.tones = [];
        this.platForms = [];
        this.timezones = [];
        this.selectedParameterData = [];
        this.autoSelectParams = {};
        this.autoSelectValue = [];
        this.chatGptModels = []

        // Get paraid dynamically
        const newsArticleId = this.parameters.find(param => param.param_value === 'News Article')?.paraid;
        const eventsId = this.parameters.find(param => param.param_value === 'Events')?.paraid;

        this.parameters.forEach(param => {
          if (param.param_type.startsWith('auto_select')) {
            // Store auto_select parameters
            if (!this.autoSelectParams[param.param_type]) {
              this.autoSelectParams[param.param_type] = [];
            }
            this.autoSelectParams[param.param_type].push(param);

            // Extract sourceIndex dynamically
            const parts = param.param_type.split("_");
            const sourceIndex = parts[parts.length - 2];

            this.selectedParameterData.push({
              param_type: param.param_type,
              param_value: param.param_value,
              sourceIndex: sourceIndex
            });

          } else {
            // Categorize standard parameters
            switch (param.param_type) {
              case 'source': this.postSources.push(param); break;
              case 'goal': this.goals.push(param); break;
              case 'audience': this.audiences.push(param); break;
              case 'tone': this.tones.push(param); break;
              case 'platform': this.platForms.push(param); break;
              case 'timeZone': this.timezones.push(param); break;
              case 'chatGpt': this.chatGptModels.push(param); break;
            }
          }
        });
        // console.log(this.timezones)
        // // ✅ SET DEFAULT TIMEZONE IF NOT SET IN POST
        // const currentTimeZone = this.postForm.controls['time_zone'].value;
        // if (!currentTimeZone) {
        //   const defaultTimeZone = this.timezones.find(tz => tz.param_value === 'Australia/Sydney');
        //   if (defaultTimeZone) {
        //     this.postForm.controls['time_zone'].setValue(defaultTimeZone.param_value);
        //   }
        // }

        // Determine auto-selected values
        if (this.event || this.article) {
          this.autoSelectValue = this.selectedParameterData
            .filter(x => x.sourceIndex == (this.event ? eventsId : newsArticleId))
            .map(x => x.param_value);

          this.filterData = [...new Set(this.autoSelectValue.flatMap(value => value.split(',').map(Number)))];

          // Filter parameter data by paraid
          this.parameterDataById = this.parameters
            .filter(param => this.filterData.includes(param.paraid))
            .reduce((acc: any[], curr: any) => {
              const existing = acc.find(item => item.param_type === curr.param_type);
              if (existing) {
                existing.param_value += `, ${curr.param_value}`;
              } else {
                acc.push({ param_type: curr.param_type, param_value: curr.param_value });
              }
              return acc;
            }, []);

          // Patch form values
          if (this.parameterDataById.length > 0) {
            this.parameterDataById.forEach((x: any) => {
              if (['goal', 'audience', 'platform', 'tone'].includes(x.param_type)) {
                this.postForm.patchValue({ [x.param_type]: x.param_value.split(',').map((item: any) => item.trim()) });
              }
            });
          }
        }

        // console.log('Auto Select Params:', this.autoSelectParams);
      },
      error: (error) => {
        this.errorMessage = 'Failed to load parameters. Please try again later. ' + error;
      },
    });
  }


  removeFromGenratePost() {
    this.article = null;
    this.sourceDetails = false;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate(['/generate-post']);
    });
  }

  genratePostValidation() {
    this.submitted = true;
    // Apply required validation
    this.postForm.get('goal')?.setValidators([Validators.required, this.multiSelectValidator]);
    this.postForm.get('tone')?.setValidators([Validators.required, this.multiSelectValidator]);
    this.postForm.get('audience')?.setValidators([Validators.required, this.multiSelectValidator]);
    this.postForm.get('source')?.setValidators(Validators.required);
    // this.postForm.get('instructions')?.setValidators(Validators.required);
    this.postForm.get('platform')?.setValidators(Validators.required);
    this.postForm.get('content')?.setValidators(Validators.required);
    this.postForm.get('ChatGpt')?.setValidators(Validators.required);

    // Update validity of the form controls
    this.postForm.updateValueAndValidity();
  }

  // Custom validator to check if at least one item is selected in multi-select
  multiSelectValidator(control: any) {
    const selectedValues = control.value;
    if (selectedValues && selectedValues.length > 0) {
      return null; // valid
    } else {
      return { 'multiSelectRequired': true }; // invalid
    }
  }

  saveDraftValidation() {
    this.submitted = true;
    this.draft = true;
    this.postForm.get('title')?.setValidators(Validators.required);
    this.postForm.get('post_schedule_date_time')?.setValidators(Validators.required);
    this.postForm.get('goal')?.setValidators(Validators.required);
    this.postForm.get('tone')?.setValidators(Validators.required);
    this.postForm.get('source')?.setValidators(Validators.required);
    // this.postForm.get('instructions')?.setValidators(Validators.required);
    this.postForm.get('audience')?.setValidators(Validators.required);
    this.postForm.get('platform')?.setValidators(Validators.required);

      // Add mandatory image validation for Facebook and Instagram
    this.postForm.get('facebook_image_url')?.setValidators(Validators.required);
    this.postForm.get('instagram_image_url')?.setValidators(Validators.required);
    this.postForm.updateValueAndValidity(); // Refresh validation rules
  }


  genratePost() {
    if (this.isGenrate) {
      this.regeneratePost(); // Call the regenerate method when "Re-Generate" is clicked
    } else {
      this.generateNewPost(); // Call the normal generate method
    }
  }

  facebookContent: string = '';
  instagramContent: string = '';
  twitterContent: string = '';
  linkedinContent: string = '';

  generateNewPost() {
    this.genratePostValidation(); // Assuming this validates fields properly
    // List of specific fields to validate
    const requiredFields = ['goal', 'tone', 'audience', 'source', 'platform', 'ChatGpt'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.postForm.controls[field] && this.postForm.controls[field].invalid) {
        // console.log(`${field} field is invalid`);
        this.postForm.controls[field].markAsTouched();
        isInvalid = true;
      }
    });
    // Stop execution if any of the specific fields are invalid
    if (isInvalid) {
      this.showAlertMessage("All field required", "danger", "exclamation-octagon")
      // console.log('Some required fields are invalid, stopping API call.');
      return;
    }

    const articleContent = document.getElementById('articleContent') as HTMLElement;
    // const event = document.getElementById('event') as HTMLElement;
    // const eventDescription = event?.dataset['discription']
    // const dateValue = event?.dataset['date'];
    if (articleContent) {
      // console.log(articleContent.textContent);
      if (this.postForm.value.source === 'News Article') {
        this.postForm.patchValue({
          source: this.postForm.value.source + " - " + (articleContent.textContent || '')
        });
      }
    }
    if (this.event) {
      if (this.postForm.value.source === 'Events') {
        this.postForm.patchValue({
          source: this.postForm.value.source + " - " + `Event Title : ${this.event.title || ''} - Event Date : ${this.event.date || ''} - Event Description : ${this.event.description || ''}`
        });
      }
    }
    this.postForm.patchValue({
      source: this.postForm.value.source
    })

    // Prepare data for API call
    const genratePostData = {
      goal: this.postForm.value.goal ? this.postForm.value.goal.join(',') : '',
      tone: this.postForm.value.tone ? this.postForm.value.tone.join(',') : '',
      audience: this.postForm.value.audience ? this.postForm.value.audience.join(',') : '',
      source: this.postForm.value.source,
      platform: this.postForm.value.platform ? this.postForm.value.platform.join(',') : '',
      instructions: this.postForm.value.instructions,
      chatgpt_model: this.postForm.value.ChatGpt,
    };
    console.log(genratePostData)
    this.loading = true;
    // Call API only if the required fields are valid

    forkJoin({
      facebook: this.service.postGenrateFacebookPostContent(genratePostData, this.ausData.id),
      instagram: this.service.postGenrateInstagramPostContent(genratePostData, this.ausData.id),
      twitter: this.service.postGenrateTwitterPostContent(genratePostData, this.ausData.id),
      linkedin: this.service.postGenrateLinkedInPostContent(genratePostData, this.ausData.id),
    }).subscribe({
      next: ({ facebook, instagram, twitter, linkedin }) => {
        // Replace newlines and patch form
        this.postForm.patchValue({
          facebookContent: facebook.replace(/\n/g, '<br>'),
          instagramContent: instagram.replace(/\n/g, '<br>'),
          twitterContent: twitter.replace(/\n/g, '<br>'),
          linkedinContent: linkedin.replace(/\n/g, '<br>'),
        });

        // Process with quill content function
        this.facebookContent = this.processQuillContent(facebook);
        this.instagramContent = this.processQuillContent(instagram);
        this.twitterContent = this.processQuillContent(twitter);
        this.linkedinContent = this.processQuillContent(linkedin);

        // Use any one for preview if needed
        this.genratedContent = this.processQuillContent(facebook);

        // Source info
        if (this.article) {
          this.postForm.patchValue({ source: 'News Article' });
        } else if (this.event) {
          this.postForm.patchValue({ source: 'Events' });
        }

        this.loading = false;
        this.isGenrate = true;
      },
      error: (err: any) => {
        this.loading = false;
        console.error('Error generating platform-specific posts:', err);
      }
    });
  }


  regeneratePost() {
    this.genratePostValidation(); // Assuming this validates fields properly
    // List of specific fields to validate
    const requiredFields = ['goal', 'tone', 'audience', 'source', 'platform', 'content', 'ChatGpt'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.postForm.controls[field] && this.postForm.controls[field].invalid) {
        // console.log(`${field} field is invalid`);
        this.postForm.controls[field].markAsTouched();
        isInvalid = true;
      }
    });
    // Stop execution if any of the specific fields are invalid
    if (isInvalid) {
      this.showAlertMessage("All field required", "danger", "exclamation-octagon")
      // console.log('Some required fields are invalid, stopping API call.');
      return;
    }

    const articleContent = document.getElementById('articleContent') as HTMLElement;
    // const event = document.getElementById('event') as HTMLElement;
    // const eventDescription = event?.dataset['discription']
    // const dateValue = event?.dataset['date'];
    if (articleContent) {
      // console.log(articleContent.textContent);
      if (this.postForm.value.source === 'News Article') {
        this.postForm.patchValue({
          source: this.postForm.value.source + " - " + (articleContent.textContent || '')
        });
      }
    }
    if (this.event) {
      if (this.postForm.value.source === 'Events') {
        this.postForm.patchValue({
          source: this.postForm.value.source + " - " + `Event Title : ${this.event.title || ''} - Event Date : ${this.event.date || ''} - Event Description : ${this.event.description || ''}`
        });
      }
    }
    this.postForm.patchValue({
      source: this.postForm.value.source
    })

    // Prepare data for API call
    const genratePostData = {
      goal: this.postForm.value.goal ? this.postForm.value.goal.join(',') : '',
      tone: this.postForm.value.tone ? this.postForm.value.tone.join(',') : '',
      audience: this.postForm.value.audience ? this.postForm.value.audience.join(',') : '',
      source: this.postForm.value.source,
      platform: this.postForm.value.platform ? this.postForm.value.platform.join(',') : '',
      instructions: this.postForm.value.instructions,
      post_content: this.postForm.value.content,
      chatgpt_model: this.postForm.value.ChatGpt,
    };
    // console.log(genratePostData)
    this.loading = true;
    // Call API only if the required fields are valid

    this.service.postReGenratePost(genratePostData, this.ausData.id).subscribe({
      next: (res) => {
        this.postForm.patchValue({ content: res.replace(/\n/g, '<br>') });
        // console.log(this.article, this.event)
        this.postForm.patchValue({ facebookContent: res.replace(/\n/g, '<br>') }); // update editor
        this.postForm.patchValue({ instagramContent: res.replace(/\n/g, '<br>') }); // update editor
        this.postForm.patchValue({ twitterContent: res.replace(/\n/g, '<br>') }); // update editor
        this.postForm.patchValue({ linkedinContent: res.replace(/\n/g, '<br>') });
        // const processedContent = res;
        // this.postForm.patchValue({ content: processedContent }); // update editor
        const processedContent = this.processQuillContent(res);
        this.genratedContent = processedContent; // update preview
        // this.facebookContent = processedContent;
        // this.instagramContent = processedContent
        // this.twitterContent = processedContent
        // this.linkedinContent = processedContent;


        if (this.article) {
          this.postForm.patchValue({ source: this.article ? 'News Article' : this.postForm.value.source });
        } else if (this.event) {
          this.postForm.patchValue({ source: this.event ? 'Events' : this.postForm.value.source });
        }
        this.postForm.patchValue({ source: this.postForm.value.source });
        this.loading = false;
        this.isGenrate = true;
      },
      error: (error) => {
        this.loading = false;
        console.error('Error generating post:', error);
      }
    });
  }


  // Helper to process content (make hashtags and links clickable)
  processQuillContent(content: string): string {
    if (!content) return '';

    // First, fix broken links if someone pasted markdown-like text
    content = content.replace(
      /\[([^\]]+)\]\([^\)]*["'](https?:\/\/[^\s"']+)["']?\)/g,
      '<a href="$2" target="_blank" style="color: #1877F2; text-decoration: underline;">$1</a>'
    );

    // Replace hashtags with clickable hashtags
    content = content.replace(
      /#(\w+)/g,
      '<a href="https://www.facebook.com/hashtag/$1" target="_blank" style="color: #1877F2;">#$1</a>'
    );

    // Replace line breaks with <br>
    content = content.replace(/\n/g, '<br>');

    return content;
  }


  saveAsDefaultPost() {
    const date = this.postForm.value.post_schedule_date_time || "";
    const time = this.postForm.value.selectedTime || "";

    const formData = {
      post_title: this.postForm.value.title || "",
      schedule_by: "",
      post_img_url: this.postForm.value.post_img_url || "",
      post_goal: Array.isArray(this.postForm.value.goal) ? this.postForm.value.goal.join(",") : "",
      tonality: Array.isArray(this.postForm.value.tone) ? this.postForm.value.tone.join(",") : "",
      target_audience: Array.isArray(this.postForm.value.audience) ? this.postForm.value.audience.join(",") : "",
      post_source: this.postForm.value.source || "",
      posting_platform: Array.isArray(this.postForm.value.platform) ? this.postForm.value.platform.join(",") : "",
      post_instructions: this.postForm.value.instructions || "",
      post_content: this.postForm.value.content || "",
      post_schedule_date_time: date && time ? `${date}T${time}` : "",
      time_zone: this.postForm.value.time_zone || "",
      image_url: this.postForm.value.image_url || "",
      post_status: 'Posted',
      chatgpt_model: this.postForm.value.ChatGpt || "",
      user_id: this.ausData.id,
      user_role: this.ausData.role,
      user_email: this.ausData.email,
      user_name: this.ausData.name,
    };

    // console.log("Final Form Data:", formData);

    this.service.updatePostById(this.postId, formData).subscribe({
      next: (res) => {
        this.showAlertMessage("Post saved successfully!", "success", "check-circle");
        setTimeout(() => {
          this.router.navigate(['/post-list']);
        }, 1000);
      },
      error: (error) => {
        console.error("Error details:", error);
        this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
      }
    });
  }


  openTimePicker() {
    const timeInput = document.getElementById('time') as HTMLInputElement;
    timeInput.showPicker(); // Opens the native time picker
  }
  openDatePicker() {
    const timeInput = document.getElementById('date') as HTMLInputElement;
    timeInput.showPicker(); // Opens the native time picker
  }

  get f() {
    return this.postForm.controls
  }

  hasError(field: string): boolean {
    return this.submitted && this.postForm.get(field)?.invalid === true;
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


  // platforms = ['facebook', 'instagram', 'twitter', 'linkedIn'];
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
      this.postForm.get('platform')?.setValue(twitterOnly);
      selectedPlatforms = []
      this.showAlertMessage("Twitter No Multi-Selct Option There.", "danger", "exclamation-octagon")
    }

    console.log('Selected platform(s):', platformValues);

  }

  createInstantPost() {
    this.saveDraftValidation()
    // List of specific fields to validate
    const requiredFields = ['goal', 'tone', 'audience', 'source', 'platform', 'title', 'content', 'post_schedule_date_time'];
//   const hasImage = this.postForm.get('facebook_image_url')?.value || this.postForm.get('instagram_image_url')?.value;
//   const hasVideo = this.postForm.get('facebook_video_url')?.value || this.postForm.get('instagram_video_url')?.value;
// const platform = this.selectedTab();
// console.log("platform",this.selectedTab())
//   if(!hasImage && !hasVideo && platform !=='twitter' && platform!=='linkedin') {
//     this.showAlertMessage("Image or video are required", "danger", "exclamation-octagon");
//     return; // Stop further processing if neither is present
//   }
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.postForm.controls[field] && this.postForm.controls[field].invalid) {
        this.postForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });

    // If any required field is invalid, show an alert and stop execution
    // if (isInvalid || !this.postForm.valid) {
    //   this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
    //   return;
    // }

    const selectedPlatforms = this.postForm.get('platform')?.value || [];

    // Twitter must be solo
    if (selectedPlatforms.includes('Twitter') && selectedPlatforms.length > 1) {
      this.showAlertMessage(
        "Twitter is not multi-select. Please select only Twitter or remove it.",
        "danger",
        "exclamation-octagon"
      );
      return;
    }

    // Platforms that require an image
    const requiresImage = selectedPlatforms.includes('Facebook') || selectedPlatforms.includes('Instagram');

    // Combine image_url and post_img_url values
    const imageUrlValue = this.postForm.get('image_url')?.value || '';
    const postImgUrlValue = this.postForm.get('post_img_url')?.value || '';
    const allImageUrls = [...imageUrlValue.split(','), ...postImgUrlValue.split(',')];

    // Check for at least one valid (non-empty) image URL
    const hasValidImageUrl = allImageUrls
      .map((url: string) => url.trim())
      .filter((url: string) => url !== '').length > 0;

    // Check for uploaded or already present images
    const hasImage = this.isImageSelect || this.isImageAlreadyPresent() || hasValidImageUrl;

    console.log('Image Check Debug:', {
      isImageSelect: this.isImageSelect,
      isImageAlreadyPresent: this.isImageAlreadyPresent(),
      image_url: imageUrlValue,
      post_img_url: postImgUrlValue,
      hasValidImageUrl,
      hasImage,
      requiresImage
    });

    if (requiresImage && !hasImage) {
      this.isImageRequired = true;
      this.showAlertMessage(
        "Post image is required for Facebook or Instagram",
        "danger",
        "exclamation-octagon"
      );
      return;
    } else {
      this.isImageRequired = false;
    }

    // if (this.file?.size > 1048576) {
    //   this.showAlertMessage("File size must be less than 1MB!. Please try again.", "danger", "exclamation-octagon");
    //   return;
    // }

    if (this.isUpdate == true && this.isImageSelect == false) {
      const formData = {
        post_title: this.postForm.value.title || "",
        schedule_by: this.postForm.value.scheduleDate || "",
        post_img_url: this.postForm.value.post_img_url || "",
        post_goal: this.postForm.value.goal ? this.postForm.value.goal.join(",") : "",
        tonality: this.postForm.value.tone ? this.postForm.value.tone.join(",") : "",
        target_audience: this.postForm.value.audience ? this.postForm.value.audience.join(",") : "",
        post_source: this.postForm.value.source || "",
        posting_platform: this.postForm.value.platform ? this.postForm.value.platform.join(",") : "",
        post_instructions: this.postForm.value.instructions || "",
        post_content: this.postForm.value.content || "",
        post_status: 'Posted',
        newsid: 0,
        generated_hashtags: "",
        chatgpt_model: this.postForm.value.ChatGpt || "",
        posted_by: `${this.ausData.id}` || null,
        post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
        time_zone: this.postForm.value.time_zone || "",
        image_url: this.postForm.value.image_url || "",
        user_id: this.ausData.id,
        user_role: this.ausData.role,
        user_email: this.ausData.email,
        user_name: this.ausData.name,
      };
      // console.log("Final Form Data:", formData);
      // console.log(formData)
      // API call after all validations pass
      this.isloading = true
      this.service.updateInstantPostById(this.postId, formData).subscribe({
        next: (res) => {
          this.showAlertMessage("Instant Post successfully!", "success", "check-circle");
          this.isloading = false
          setTimeout(() => {
            this.router.navigate(['/post-list']);
          }, 1000);
        },
        error: (error) => {
          this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
          this.isloading = false
        }
      });
    } else if (this.isImageSelect == true && this.isUpdate == false) {
      // if (this.file.size > 1048576) {
      //   this.showAlertMessage("File size must be less than 1MB!. Please try again.", "danger", "exclamation-octagon");
      //   return;
      // }
      // const selectedFiles: File[] = [];
      const uploadTasks = [];

      const imageUploadMap: { [key in 'facebook' | 'instagram' | 'twitter' | 'linkedin']: File[] } = {
        facebook: this.facebookFiles,
        instagram: this.instagramFiles,
        twitter: this.twitterFiles,
        linkedin: this.linkedinFiles,
      };

      const uploadedUrls: { [key: string]: string | null } = {
        facebook: null,
        instagram: null,
        twitter: null,
        linkedin: null,
      };

      // Loop through each platform and add its upload observable to the task list if files exist
      for (const platform in imageUploadMap) {
        const files = imageUploadMap[platform as keyof typeof imageUploadMap];
        if (files && files.length > 0) {
          uploadTasks.push(
            this.service.uploadPostImage(files, this.imgType, this.ausData.id).pipe(
              tap(response => {
                uploadedUrls[platform] = response.file_paths;
                console.log(`${platform} image uploaded:`, response.file_paths);
              })
            )
          );
        }
      }

      // If no uploads, push a dummy observable to maintain structure
      const tasksToRun = uploadTasks.length > 0 ? forkJoin(uploadTasks) : forkJoin([]);

      tasksToRun.subscribe({
        next: () => {
          const formData = {
            post_title: this.postForm.value.title || "",
            schedule_by: "",
            post_goal: this.postForm.value.goal?.join(",") || "",
            tonality: this.postForm.value.tone?.join(",") || "",
            target_audience: this.postForm.value.audience?.join(",") || "",
            post_source: this.postForm.value.source || "",
            posting_platform: this.postForm.value.platform?.join(",") || "",
            post_instructions: this.postForm.value.instructions || "",
            post_content: this.postForm.value.content || "",
            chatgpt_model: this.postForm.value.ChatGpt || "",
            post_status: 'Posted',
            newsid: 0,
            generated_hashtags: "",
            posted_by: `${this.ausData.id}`,
            post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
            time_zone: this.postForm.value.time_zone || "",
            image_url: this.postForm.value.image_url || "",

            // Platform-specific uploads and content
            facebook_image_url: this.postForm.value.facebook_image_url,
            facebook_image_upload: uploadedUrls['facebook'],
            facebook_video_url: this.postForm.value.facebook_video_url,
            facebook_content: this.postForm.value.facebookContent || "",

            insta_image_url: this.postForm.value.insta_image_url,
            insta_image_upload: uploadedUrls['instagram'],
            insta_video_url: this.postForm.value.insta_video_url,
            insta_content: this.postForm.value.instagramContent || "",

            twitter_image_url: this.postForm.value.twitter_image_url,
            twitter_image_upload: uploadedUrls['twitter'],
            twitter_video_url: this.postForm.value.twitter_video_url,
            twitter_content: this.postForm.value.twitterContent || "",

            linkedin_image_url: this.postForm.value.linkedin_image_url,
            linkedin_image_upload: uploadedUrls['linkedin'],
            linkedin_video_url: this.postForm.value.linkedin_video_url,
            linkedin_docs: this.linkedinDocPreview,
            linkedin_content: this.postForm.value.linkedinContent || "",

            user_id: this.ausData.id,
            user_role: this.ausData.role,
            user_email: this.ausData.email,
            user_name: this.ausData.name,
          };

          console.log("Final Form Data:", formData);

          // API call after all uploads are complete
          this.service.addInstantPostData(formData).subscribe({
            next: (response) => {
              console.log(response)
              this.showAlertMessage("Instant Post successfully!", "success", "check-circle");
              setTimeout(() => {
                this.router.navigate(['/post-list']);
              }, 1000);
            },
            error: (error) => {
              console.log(error)
              this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
            }
          });
        },
        error: (uploadErr: any) => {
          console.error("Error during image upload:", uploadErr);
        }
      });
    } else if (this.isImageSelect == false && this.isUpdate == false) {

      const formData = {
        post_title: this.postForm.value.title || "",
        schedule_by: this.postForm.value.scheduleDate || "",
        post_img_url: "",
        post_goal: this.postForm.value.goal ? this.postForm.value.goal.join(",") : "",
        tonality: this.postForm.value.tone ? this.postForm.value.tone.join(",") : "",
        target_audience: this.postForm.value.audience ? this.postForm.value.audience.join(",") : "",
        post_source: this.postForm.value.source || "",
        posting_platform: this.postForm.value.platform ? this.postForm.value.platform.join(",") : "",
        post_instructions: this.postForm.value.instructions || "",
        post_content: this.postForm.value.content || "",
        chatgpt_model: this.postForm.value.ChatGpt || "",
        post_status: 'Posted',
        newsid: 0,
        generated_hashtags: "",
        posted_by: `${this.ausData.id}` || null,
        post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
        time_zone: this.postForm.value.time_zone || "",
        image_url: this.postForm.value.image_url || "",
        user_id: this.ausData.id,
        user_role: this.ausData.role,
        user_email: this.ausData.email,
        user_name: this.ausData.name,
      };
      // console.log("Final Form Data:", formData);
      // console.log(formData)
      // API call after all validations pass
      this.isloading = true;
      this.service.addInstantPostData(formData).subscribe({
        next: (res) => {
          this.showAlertMessage("Instant Post successfully!", "success", "check-circle");
          this.isloading = false
          setTimeout(() => {
            this.router.navigate(['/post-list']);
          }, 1000);
        },
        error: (error) => {
          this.isloading = false
          this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
        }
      });
    } else if (this.isImageSelect == true && this.isUpdate == true) {
      // if (this.file.size > 1048576) {
      //   this.showAlertMessage("File size must be less than 1MB!. Please try again.", "danger", "exclamation-octagon");
      //   return;
      // }
      // const selectedFiles: File[] = [];
      const uploadTasks = [];

      const imageUploadMap: { [key in 'facebook' | 'instagram' | 'twitter' | 'linkedin']: File[] } = {
        facebook: this.facebookFiles,
        instagram: this.instagramFiles,
        twitter: this.twitterFiles,
        linkedin: this.linkedinFiles,
      };

      const uploadedUrls: { [key: string]: string | null } = {
        facebook: null,
        instagram: null,
        twitter: null,
        linkedin: null,
      };

      // Loop through each platform and add its upload observable to the task list if files exist
      for (const platform in imageUploadMap) {
        const files = imageUploadMap[platform as keyof typeof imageUploadMap];
        if (files && files.length > 0) {
          uploadTasks.push(
            this.service.uploadPostImage(files, this.imgType, this.ausData.id).pipe(
              tap(response => {
                uploadedUrls[platform] = response.file_paths;
                console.log(`${platform} image uploaded:`, response.file_paths);
              })
            )
          );
        }
      }

      // If no uploads, push a dummy observable to maintain structure
      const tasksToRun = uploadTasks.length > 0 ? forkJoin(uploadTasks) : forkJoin([]);

      tasksToRun.subscribe({
        next: () => {
          const formData = {
            post_title: this.postForm.value.title || "",
            schedule_by: "",
            post_goal: this.postForm.value.goal?.join(",") || "",
            tonality: this.postForm.value.tone?.join(",") || "",
            target_audience: this.postForm.value.audience?.join(",") || "",
            post_source: this.postForm.value.source || "",
            posting_platform: this.postForm.value.platform?.join(",") || "",
            post_instructions: this.postForm.value.instructions || "",
            post_content: this.postForm.value.content || "",
            chatgpt_model: this.postForm.value.ChatGpt || "",
            post_status: 'Save Draft',
            newsid: 0,
            generated_hashtags: "",
            posted_by: `${this.ausData.id}`,
            post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
            time_zone: this.postForm.value.time_zone || "",
            image_url: this.postForm.value.image_url || "",

            // Platform-specific uploads and content
            facebook_image_url: this.postForm.value.facebook_image_url,
            facebook_image_upload: uploadedUrls['facebook'],
            facebook_video_url: this.postForm.value.facebook_video_url,
            facebook_content: this.postForm.value.facebookContent || "",

            insta_image_url: this.postForm.value.insta_image_url,
            insta_image_upload: uploadedUrls['instagram'],
            insta_video_url: this.postForm.value.insta_video_url,
            insta_content: this.postForm.value.instagramContent || "",

            twitter_image_url: this.postForm.value.twitter_image_url,
            twitter_image_upload: uploadedUrls['twitter'],
            twitter_video_url: this.postForm.value.twitter_video_url,
            twitter_content: this.postForm.value.twitterContent || "",

            linkedin_image_url: this.postForm.value.linkedin_image_url,
            linkedin_image_upload: uploadedUrls['linkedin'],
            linkedin_video_url: this.postForm.value.linkedin_video_url,
            linkedin_docs: this.linkedinDocPreview,
            linkedin_content: this.postForm.value.linkedinContent || "",

            user_id: this.ausData.id,
            user_role: this.ausData.role,
            user_email: this.ausData.email,
            user_name: this.ausData.name,
          };

          console.log("Final Form Data:", formData);

          // API call after all uploads are complete
          this.service.addInstantPostData(formData).subscribe({
            next: (response) => {
              console.log(response)
              this.showAlertMessage("Instant Post successfully!", "success", "check-circle");
              setTimeout(() => {
                this.router.navigate(['/post-list']);
              }, 1000);
            },
            error: (error) => {
              console.log(error)
              this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
            }
          });
        },
        error: (uploadErr: any) => {
          console.error("Error during image upload:", uploadErr);
        }
      });
    }
  }

  get hasValidImageUrl(): boolean {
    const instagramImageUrl = this.postForm.get('instagram_image_url')?.value || '';
    const facebookImageUrl = this.postForm.get('facebook_image_url')?.value || '';

    const allUrls = [
      ...instagramImageUrl.split(','),
      ...facebookImageUrl.split(',')
    ]
      .map((url: string) => url.trim())
      .filter((url: string) => url !== '');

    return allUrls.length > 0;
  }

  facebookFiles: File[] = [];
  instagramFiles: File[] = [];
  twitterFiles: File[] = [];
  linkedinFiles: File[] = [];

  // deleteImage(platform: string = '') {
  //   // this.selectedImage = '';
  //   // this.image = '';
  //   // this.imagePreviews = [];
  //   // this.isImageSelect = false;
  //   console.log(this.postForm.value.post_img_url)
  //   this.postPreview = false;

  //   let imagePreviews = [];
  //   let imageFieldKey = '';
  //   let selectedFiles = [];

  //   if (platform === 'facebook') {
  //     imagePreviews = this.imageFacebookPreviewsPop || [];
  //     imageFieldKey = 'facebook_image_url';
  //     selectedFiles = this.facebookFiles || [];
  //   } else if (platform === 'instagram') {
  //     imagePreviews = this.imageInstagramPreviewsPop || [];
  //     imageFieldKey = 'instagram_image_url';
  //     selectedFiles = this.instagramFiles || [];
  //   } else if (platform === 'twitter') {
  //     imagePreviews = this.imageTwitterPreviewsPop || [];
  //     imageFieldKey = 'twitter_image_url';
  //     selectedFiles = this.twitterFiles || [];
  //   } else if (platform === 'linkedin') {
  //     imagePreviews = this.imageLinkedinPreviewsPop || [];
  //     imageFieldKey = 'linkedin_image_url';
  //     selectedFiles = this.linkedinFiles || [];
  //   } else {
  //     imagePreviews = this.imagePreviews || [];
  //     imageFieldKey = 'post_img_url';
  //     selectedFiles = this.selectedFiles || [];
  //   }

  //   if (selectedFiles.length !== 0) {
  //     this.selectedImage = '';
  //     this.image = '';
  //     if (platform === 'facebook') this.imageFacebookPreviewsPop = [];
  //     else if (platform === 'instagram') this.imageInstagramPreviewsPop = [];
  //     else if (platform === 'twitter') this.imageTwitterPreviewsPop = [];
  //     else if (platform === 'linkedin') this.imageLinkedinPreviewsPop = [];
  //     else this.imagePreviews = [];

  //     this.isImageSelect = false;
  //   } else {
  //     const rawImageString = this.postForm.value[imageFieldKey];
  //     const imageNames = rawImageString?.split(',').map((name: any) => name.trim()) || [];

  //     this.service.deleteMultipleGenratePostsImage(imageNames).subscribe({
  //       next: (response) => {
  //         console.log('Deleted:', response);
  //         this.showAlertMessage("Post Image deleted successfully!", "success", "check-circle");
  //         this.selectedImage = '';
  //         this.image = '';
  //         this.isImageSelect = false;

  //         // Clear preview for selected platform
  //         if (platform === 'facebook') this.imageFacebookPreviewsPop = [];
  //         else if (platform === 'instagram') this.imageInstagramPreviewsPop = [];
  //         else if (platform === 'twitter') this.imageTwitterPreviewsPop = [];
  //         else if (platform === 'linkedin') this.imageLinkedinPreviewsPop = [];
  //         else this.imagePreviews = [];

  //         // Update form field value to ""
  //         this.postForm.patchValue({ [imageFieldKey]: "" });

  //         const formData = {
  //           post_title: this.postForm.value.title || "",
  //           schedule_by: "",
  //           post_img_url: this.postForm.value.post_img_url || "",
  //           facebook_image_url: this.postForm.value.facebook_image_url || "",
  //           instagram_image_url: this.postForm.value.instagram_image_url || "",
  //           twitter_image_url: this.postForm.value.twitter_image_url || "",
  //           linkedin_image_url: this.postForm.value.linkedin_image_url || "",
  //           post_goal: this.postForm.value.goal ? this.postForm.value.goal.join(",") : "",
  //           tonality: this.postForm.value.tone ? this.postForm.value.tone.join(",") : "",
  //           target_audience: this.postForm.value.audience ? this.postForm.value.audience.join(",") : "",
  //           post_source: this.postForm.value.source || "",
  //           posting_platform: this.postForm.value.platform ? this.postForm.value.platform.join(",") : "",
  //           post_instructions: this.postForm.value.instructions || "",
  //           post_content: this.postForm.value.content || "",
  //           post_status: this.postData.post_status,
  //           newsid: 0,
  //           generated_hashtags: "",
  //           posted_by: `${this.ausData.id}`,
  //           post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
  //           time_zone: this.postForm.value.time_zone || "",
  //           image_url: this.postForm.value.image_url || "",
  //           chatgpt_model: this.postForm.value.ChatGpt || "",
  //           user_id: this.ausData.id,
  //           user_role: this.ausData.role,
  //           user_email: this.ausData.email,
  //           user_name: this.ausData.name,
  //         };

  //         this.service.updatePostById(this.postId, formData).subscribe({
  //           next: () => {
  //             setTimeout(() => {
  //               this.getPostDataById();
  //             }, 0);
  //           },
  //           error: () => {
  //             this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
  //           }
  //         });
  //       },
  //       error: (error) => {
  //         console.log('Delete error:', error);
  //       }
  //     });
  //   }

  // }


  deleteImage(platform: string) {
    this.postPreview = false;
    // facebook
    if(this.facebookFileInput){
this.facebookFileInput.nativeElement.value = '';
this.postForm?.get('facebook_image_upload')?.setValue("");}
// instagram
if(this.instagramFileInput){
this.instagramFileInput.nativeElement.value = '';
this.postForm?.get('instagram_image_upload')?.setValue("");
}
// twitter
if(this.twitterFileInput){
this.twitterFileInput.nativeElement.value = '';
this.postForm?.get('twitter_image_upload')?.setValue("");
}
// LinkedIn
if(this.linkedinFileInput){
this.linkedinFileInput.nativeElement.value = '';
this.postForm?.get('linkedin_image_upload')?.setValue("");
}
    const clearPlatformFiles = () => {
      if (platform === 'facebook') {
        this.imageFacebookPreviews = [];
        this.facebookFiles = [];
      } else if (platform === 'instagram') {
        this.imageInstagramPreviews = [];
        this.instagramFiles = [];
      } else if (platform === 'twitter') {
        this.imageTwitterPreviews = [];
        this.twitterFiles = [];
      } else if (platform === 'linkedin') {
        this.imageLinkedinPreviews = [];
        this.linkedinFiles = [];
      } else {
        this.imagePreviews = [];
        this.selectedFiles = [];
      }
    };

    const hasPlatformFiles = () => {
      if (platform === 'facebook') return this.facebookFiles?.length;
      if (platform === 'instagram') return this.instagramFiles?.length;
      if (platform === 'twitter') return this.twitterFiles?.length;
      if (platform === 'linkedin') return this.linkedinFiles?.length;
      return this.selectedFiles?.length;
    };

    if (hasPlatformFiles()) {
      clearPlatformFiles();
    } else {
      this.deleteServerImages(platform);
    }

    if (this.platformImagePreviews[platform]) {
      this.platformImagePreviews[platform] = [];
    }

    this.isImageSelect = false;
  }

  deleteServerImages(platform: string) {
    let rawImageString: string | string[] | null = null;

    switch (platform) {
      case 'facebook':
        rawImageString = this.imageFacebookPreviews;
        console.log(rawImageString)
        break;
      case 'instagram':
        rawImageString = this.imageInstagramPreviews;
        break;
      case 'twitter':
        rawImageString = this.imageTwitterPreviews;
        break;
      case 'linkedin':
        rawImageString = this.imageLinkedinPreviews;
        break;
    }

    // Convert raw data into array of filenames
    let imageNames: string[] = [];

    if (typeof rawImageString === 'string') {
      imageNames = rawImageString
        .split(',')
        .filter(Boolean)
        .map((url: any) => url.trim().split('/').pop() || '');
    } else if (Array.isArray(rawImageString)) {
      imageNames = rawImageString
        .filter(Boolean)
        .map((url: any) => url.trim().split('/').pop() || '');
    }

    if (imageNames.length === 0) return;

    this.service.deleteMultipleGenratePostsImage(imageNames).subscribe({
      next: (response) => {
        this.showAlertMessage("Post Image Delete successfully!", "success", "check-circle");

        const formData = {
          post_title: this.postForm.value.title || "",
          schedule_by: "",
          post_img_url: "",
          post_goal: this.postForm.value.goal ? this.postForm.value.goal.join(",") : "",
          tonality: this.postForm.value.tone ? this.postForm.value.tone.join(",") : "",
          target_audience: this.postForm.value.audience ? this.postForm.value.audience.join(",") : "",
          post_source: this.postForm.value.source || "",
          posting_platform: this.postForm.value.platform ? this.postForm.value.platform.join(",") : "",
          post_instructions: this.postForm.value.instructions || "",
          post_content: this.postForm.value.content || "",
          post_status: this.postData.post_status,
          newsid: 0,
          generated_hashtags: "",
          posted_by: `${this.ausData.id}`,
          post_schedule_date_time: this.postForm.value.post_schedule_date_time + 'T' + this.postForm.value.selectedTime || "",
          time_zone: this.postForm.value.time_zone || "",
          image_url: this.postForm.value.image_url || "",
          chatgpt_model: this.postForm.value.ChatGpt || "",
          user_id: this.ausData.id,
          user_role: this.ausData.role,
          user_email: this.ausData.email,
          user_name: this.ausData.name,

          facebook_image_upload: "",
          insta_image_upload: "",
          linkedin_image_upload: "",
          twitter_image_upload: "",
        };

        this.service.updatePostById(this.postId, formData).subscribe({
          next: () => {
            setTimeout(() => {
              this.getPostDataById();
            }, 0);
          },
          error: () => {
            this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
          }
        });
      },
      error: (error) => {
        console.log('Delete error:', error);
      }
    });
  }




  selectedImageIndex: number = 0;
  selectedImagePopup: string | null = null;
  selectedImageList: string[] = [];
  currentPlatform: 'facebook' | 'instagram' | 'twitter' | 'linkedin' = 'facebook';

  openImagePopup(imgSrc: string, platform: 'facebook' | 'instagram' | 'twitter' | 'linkedin') {
    let imageList: string[] = [];

    switch (platform) {
      case 'facebook':
        imageList = this.allFacebookImages;
        break;
      case 'instagram':
        imageList = this.allInstagramImages;
        break;
      case 'twitter':
        imageList = this.allTwitterImages;
        break;
      case 'linkedin':
        imageList = this.allLinkedinImages;
        break;
    }

    const index = imageList.indexOf(imgSrc);
    if (index !== -1) {
      this.selectedImageList = imageList;
      this.selectedImageIndex = index;
      this.selectedImagePopup = imgSrc;
      this.currentPlatform = platform;
    }
  }


  closePopup() {
    this.selectedImagePopup = null;
  }

  showNextImage(event: MouseEvent) {
    event.stopPropagation();
    if (this.selectedImageList && this.selectedImageIndex < this.selectedImageList.length - 1) {
      this.selectedImageIndex++;
      this.selectedImagePopup = this.selectedImageList[this.selectedImageIndex];
    }
  }

  showPrevImage(event: MouseEvent) {
    event.stopPropagation();
    if (this.selectedImageList && this.selectedImageIndex > 0) {
      this.selectedImageIndex--;
      this.selectedImagePopup = this.selectedImageList[this.selectedImageIndex];
    }
  }

  currentImageIndex = 0;

  nextImage() {
    if (this.currentImageIndex < this.allInstagramImages.length - 1) {
      this.currentImageIndex++;
    }
  }

  prevImage() {
    if (this.currentImageIndex > 0) {
      this.currentImageIndex--;
    }
  }

  selectedTab = signal<'facebook' | 'instagram' | 'twitter' | 'linkedin'>('facebook');

  selectTab(tab: 'facebook' | 'instagram' | 'twitter' | 'linkedin') {
    this.selectedTab.set(tab);
  }


  // linkedinDocPreview: string = '';
  renderedCanvases: HTMLCanvasElement[] = [];
  currentPage: number = 0;
  linkedinDocumentFile: any;


  onFileLinkDocChange(event: any) {
    const file = event.target.files[0]; // ✅ Get the selected File
    if (file) {
      this.isDoc = true;
      const fileName = file.name;
      console.log("Selected file name:", fileName);

      // ✅ DO NOT overwrite with fileName string
      this.linkedinDocumentFile = file; // 👈 Keep the actual File object

      // Clear other fields
      this.postForm.get('linkedin_image_url')?.setValue('');
      this.postForm.get('linkedin_video_url')?.setValue('');
      this.postForm.get('linkedin_image_url')?.updateValueAndValidity();
      this.postForm.get('linkedin_video_url')?.updateValueAndValidity();

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.linkedinDocPreview = e.target.result; // base64 preview
        this.loadPdfFromBase64(this.linkedinDocPreview);
      };
      reader.readAsDataURL(file);
    }
  }





  loadPdfFromBase64(base64Data: string) {
    this.renderedCanvases = [];
    this.currentPage = 0;

    const container = document.getElementById('pdf-preview');
    if (container) container.innerHTML = '';

    const rawData = this.base64ToUint8Array(base64Data);

    pdfjsLib.getDocument({ data: rawData }).promise.then((pdf) => {
      const canvasPromises: Promise<HTMLCanvasElement>[] = [];

      const FIXED_WIDTH = 600; // in pixels
      const FIXED_HEIGHT = 800; // in pixels

      for (let i = 1; i <= pdf.numPages; i++) {
        canvasPromises.push(
          pdf.getPage(i).then((page) => {
            const originalViewport = page.getViewport({ scale: 1 });
            const scaleX = FIXED_WIDTH / originalViewport.width;
            const scaleY = FIXED_HEIGHT / originalViewport.height;
            const scale = Math.min(scaleX, scaleY); // scale to fit within fixed size

            const scaledViewport = page.getViewport({ scale });

            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');

            canvas.width = scaledViewport.width;
            canvas.height = scaledViewport.height;

            return page.render({ canvasContext: context!, viewport: scaledViewport }).promise.then(() => canvas);
          })
        );
      }

      Promise.all(canvasPromises).then((canvases) => {
        this.renderedCanvases = canvases;
        this.showPage(0); // show the first page
      });
    });
  }


  base64ToUint8Array(base64: string): Uint8Array {
    const raw = atob(base64.split(',')[1]);
    const uint8Array = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) {
      uint8Array[i] = raw.charCodeAt(i);
    }
    return uint8Array;
  }

  showPage(index: number) {
    if (index < 0 || index >= this.renderedCanvases.length) return;

    const containerId = this.isFullscreen ? 'fullscreen-pdf' : 'pdf-preview';
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    const canvas = this.renderedCanvases[index];

    // Wrap canvas for consistent styling
    const wrapper = document.createElement('div');
    wrapper.className = 'pdf-page';

    canvas.style.width = '100%';
    canvas.style.height = 'auto'; // Or a fixed height if needed (e.g. '600px')

    wrapper.appendChild(canvas);
    container.appendChild(wrapper);

    this.currentPage = index;

    // Optional: update the slider background color
    this.sliderBackground = `linear-gradient(to right, #0073b1 ${(index / (this.renderedCanvases.length - 1)) * 100}%, #dfe3e8 0%)`;
  }


  sliderBackground: string = '';

  updateSliderBackground(event: any) {
    const value = +event.target.value;
    this.showPage(value);
  }


  nextPage() {
    if (this.currentPage < this.renderedCanvases.length - 1) {
      this.showPage(this.currentPage + 1);
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.showPage(this.currentPage - 1);
    }
  }

  isFullscreen = false;

  toggleFullScreen() {
    this.isFullscreen = !this.isFullscreen;
    sessionStorage.setItem('isFullscreen', this.isFullscreen.toString());

    const fullscreenContainer = document.getElementById('fullscreen-pdf');
    if (!fullscreenContainer) return;

    fullscreenContainer.innerHTML = ''; // Clear old content

    if (this.isFullscreen) {
      // ✅ Inject the canvas of the current page into fullscreen container
      const currentCanvas = this.renderedCanvases[this.currentPage];
      if (currentCanvas) {
        fullscreenContainer.appendChild(currentCanvas);
      }
    } else {
      // ❗ Optional: Restore canvas to original container if needed
      const originalContainer = document.getElementById('normal-pdf');
      if (originalContainer) {
        const currentCanvas = this.renderedCanvases[this.currentPage];
        if (currentCanvas) {
          originalContainer.appendChild(currentCanvas);
        }
      }
    }
  }


  deleteLinkedinDoc() {
    this.linkedinDocPreview = '';
    this.renderedCanvases = [];
    this.postForm.get('linkedin_docs')?.setValue('');
    const container = document.getElementById('pdf-preview');
    if (container) container.innerHTML = '';
  }


  validatePlatformImages(): void {
    const platformValue = this.postForm.get('platform')?.value || [];
    const platforms = Array.isArray(platformValue) ? platformValue : platformValue.split(',');

    const facebookImage = this.postForm.get('facebook_image_upload')?.value?.trim();
    const instagramImage = this.postForm.get('instagram_image_upload')?.value?.trim();

    const errors: string[] = [];

    if (platforms.includes('facebook') && !facebookImage) {
      errors.push('Image is required for Facebook.');
    }

    if (platforms.includes('instagram') && !instagramImage) {
      errors.push('Image is required for Instagram.');
    }

    if (errors.length > 0) {
      this.showAlertMessage(errors.join(' '), "danger", "exclamation-octagon");
    }
  }

  allGroupNames: string[] = [];
  allGroupData: any;

  getAllApiGroups() {
    this.service.getApiGroups().subscribe({
      next: (response) => {
        console.log(response)
        this.allGroupData = response.api_groups;
        this.allGroupNames = response.api_groups.map((group: any) => group.group_name);


        // ✅ Auto-select all group names in the form
        this.postForm.patchValue({
          socialMediaGroups: this.allGroupNames
        });


        // // Create a map: id -> name
        // this.accountIdNameMap = response.api_manage.reduce((acc: any, item: any) => {
        //   acc[item.api_manage_id] = item.account_name;
        //   return acc;
        // }, {} as { [key: string]: string });


        // // Create a map: id -> type
        // this.accountTypeNameMap = response.api_manage.reduce((acc: any, item: any) => {
        //   acc[item.api_manage_id] = item.account_type;
        //   return acc;
        // }, {} as { [key: string]: string });

        // // Create a map: id -> account_link
        // this.accountLinkNameMap = response.api_manage.reduce((acc: any, item: any) => {
        //   acc[item.api_manage_id] = item.account_link;
        //   return acc;
        // }, {} as { [key: string]: string });

        // // Create a map: id -> platform
        // this.accountPlatformNameMap = response.api_manage.reduce((acc: any, item: any) => {
        //   acc[item.api_manage_id] = item.platform;
        //   return acc;;
        // }, {} as { [key: string]: string })


      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  facebookData: any[] = [];
  instagramData: any[] = [];
  twitterData: any[] = [];
  linkedinData: any[] = [];

  accountIdNameMap: { [key: string]: string } = {};
  accountTypeNameMap: { [key: string]: string } = {};
  accountLinkNameMap: { [key: string]: string } = {};
  // accountPlatformNameMap: { [key: string]: string } = {};


  selectedGroupsData: any[] = [];
  selectedGroup: any;
  activeTab: string = '';
  groupAccountsByPlatform: {
    [groupName: string]: {
      [platform: string]: {
        id: string;
        name: string;
        type: string;
        link: string;
      }[];
    };
  } = {};

  groupedPlatformData: { [platform: string]: any[] } = {};
  groupedPlatformDataByGroup: {
    [groupName: string]: {
      [platform: string]: any[];
    };
  } = {};
  viewSelectedGroups() {
    const selectedNames: string[] = this.postForm.value.socialMediaGroups || [];

    this.selectedGroupsData = (this.allGroupData || []).filter((group: any) =>
      selectedNames.includes(group.group_name)
    );

    // Reset the final grouped data
    this.groupedPlatformDataByGroup = {};

    // Get platform/account data first
    this.service.getApiManage().subscribe({
      next: (response) => {
        // Build lookup maps
        const data = response.api_manage;
        this.accountIdNameMap = {};
        this.accountTypeNameMap = {};
        this.accountLinkNameMap = {};
        this.accountPlatformNameMap = {};

        data.forEach((item: any) => {
          this.accountIdNameMap[item.api_manage_id] = item.account_name;
          this.accountTypeNameMap[item.api_manage_id] = item.account_type;
          this.accountLinkNameMap[item.api_manage_id] = item.account_link;
          this.accountPlatformNameMap[item.api_manage_id] = item.platform;
        });

        // Now that maps are ready, group account data by group name and platform
        this.selectedGroupsData.forEach(group => {
          const groupName = group.group_name;
          const ids = (group.api_manage_id || '').split(',').map((id: string) => id.trim());

          if (!this.groupedPlatformDataByGroup[groupName]) {
            this.groupedPlatformDataByGroup[groupName] = {};
          }

          ids.forEach((id: any) => {
            const platform = this.accountPlatformNameMap[id] || 'Unknown';
            const accountData = {
              id,
              name: this.accountIdNameMap[id] || 'No Account Name',
              type: this.accountTypeNameMap[id] || 'N/A',
              link: this.accountLinkNameMap[id] || '#'
            };

            if (!this.groupedPlatformDataByGroup[groupName][platform]) {
              this.groupedPlatformDataByGroup[groupName][platform] = [];
            }

            this.groupedPlatformDataByGroup[groupName][platform].push(accountData);
          });
        });

        console.log('Resolved Grouped Data:', this.groupedPlatformDataByGroup);

        const modalElement = document.getElementById('open');
        modalElement?.click();
      },
      error: (err) => console.error(err)
    });
  }


  getGroupNames(): string[] {
    return Object.keys(this.groupedPlatformDataByGroup || {});
  }

  getPlatformNames(groupName: string): string[] {
    return Object.keys(this.groupedPlatformDataByGroup[groupName] || {});
  }


  capitalizeFirstLetter(text: string): string {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  openInNewTab(url: string): void {
    // console.log(url);
    // Ensure URL is absolute
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }
    window.open(url, '_blank');
  }

}



// onImageChange(event: Event) {
//   const fileInput = event.target as HTMLInputElement;
//   this.imageSelected = !!fileInput?.files?.length;
// }


export function maxImageUrlCountValidator(max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value || '';

    // Allow empty input
    if (!value.trim()) {
      return null;
    }

    const urls = value
      .split(',')
      .map((url: string) => url.trim())
      .filter(url => !!url);

    return urls.length > max
      ? { maxImages: { actualCount: urls.length, max } }
      : null;
  };
}