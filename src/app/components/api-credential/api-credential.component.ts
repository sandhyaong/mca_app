import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { FooterComponent } from '../footer/footer.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserServices } from '../../services/user.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-api-credential',
  imports: [HeaderComponent, SidebarComponent, FooterComponent, RouterModule, CommonModule, ReactiveFormsModule],
  templateUrl: './api-credential.component.html',
  styleUrl: './api-credential.component.css'
})
export class ApiCredentialComponent implements OnInit {
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: string = "";
  socialForm: FormGroup;
  fbForm: FormGroup;
  instagramForm: FormGroup;
  linkedinForm: FormGroup;
  twitterForm: FormGroup;
  apiGroup: FormGroup;
  selectedPlatform: string = 'facebook'; // Default tab selection
  isclientTokenTab: boolean = false;
  ausData: any;
  allGroupData: any;

  isUpdate: boolean = false;
  isAdded: boolean = false;
  selectionError: boolean = false;
  Object: any;

  constructor(private fb: FormBuilder, private service: UserServices, private cd: ChangeDetectorRef) {
    this.socialForm = this.fb.group({
      instagram_page_id: [''],
      instagram_access_token: [''],
      facebook_page_id: [''],
      facebook_access_token: [''],
      linkedin_access_token: [''],
      linkedin_page_id: [''],
      twitter_customer_key: [''],
      twitter_customer_secret: [''],
      twitter_access_token: [''],
      twitter_access_secret: [''],
      openAI_access_token: [''],
      aws_access_key_id: [''],
      aws_secret_access_key: [''],
      aws_region: [''],
      sender_email: [''],
      access_token: [''],
    });

    this.isUpdate = false;
    this.isAdded = false;

    this.fbForm = this.fb.group({
      facebookAccountName: ['', Validators.required],
      facebookAccountType: ['Page'],
      facebook_pageId: ['', Validators.required],
      facebookAccessToken: ['', Validators.required],
      facebookAccountLink: ['', Validators.required],
      platform: 'facebook'
    });

    // Conditionally require pageId if account type is "Page"
    this.fbForm.get('facebookAccountType')?.valueChanges.subscribe(type => {
      const pageIdControl = this.fbForm.get('facebook_pageId');
      if (type === 'Page') {
        pageIdControl?.setValidators(Validators.required);
      } else {
        pageIdControl?.clearValidators();
      }
      pageIdControl?.updateValueAndValidity();
    });



    this.instagramForm = this.fb.group({
      instaAccountName: ['', Validators.required],
      instaAccountType: ['Page'],
      insta_pageId: ['', Validators.required],
      instaAccessToken: ['', Validators.required],
      instaAccountLink: ['', Validators.required],
      platform: 'instagram'
    });

    // Conditionally require pageId if account type is "Page"
    this.instagramForm.get('instaAccountType')?.valueChanges.subscribe(type => {
      const pageIdControl = this.instagramForm.get('insta_pageId');
      if (type === 'Page') {
        pageIdControl?.setValidators(Validators.required);
      } else {
        pageIdControl?.clearValidators();
      }
      pageIdControl?.updateValueAndValidity();
    });


    this.linkedinForm = this.fb.group({
      linkedinAccountName: ['', Validators.required],
      linkedinAccountType: ['Page'],
      linkedin_pageId: ['', Validators.required],
      linkedinAccessToken: ['', Validators.required],
      linkedinAccountLink: ['', Validators.required],
      platform: 'linkedin'
    });


    // Conditionally require pageId if account type is "Page"
    this.linkedinForm.get('linkedinAccountType')?.valueChanges.subscribe(type => {
      const pageIdControl = this.linkedinForm.get('linkedin_pageId');
      if (type === 'Page') {
        pageIdControl?.setValidators(Validators.required);
      } else {
        pageIdControl?.clearValidators();
      }
      pageIdControl?.updateValueAndValidity();
    });


    this.twitterForm = this.fb.group({
      twitterAccountName: ['', Validators.required],
      twitterAccountType: ['Page'],
      twitter_customer_key: ['', Validators.required],
      twitter_customer_secret: ['', Validators.required],
      twitter_access_token: ['', Validators.required],
      twitter_access_secret: ['', Validators.required],
      twitterAccountLink: ['', Validators.required],
      platform: 'twitter'
    });


    // Conditionally require pageId if account type is "Page"
    this.twitterForm.get('twitterAccountType')?.valueChanges.subscribe(type => {
      const pageIdControl = this.twitterForm.get('twitter_pageId');
      if (type === 'Page') {
        pageIdControl?.setValidators(Validators.required);
      } else {
        pageIdControl?.clearValidators();
      }
      pageIdControl?.updateValueAndValidity();
    });


    this.apiGroup = this.fb.group({
      groupName: [''],
      api_manage_id: ['']
    })

  }

  ngOnInit(): void {
    this.getAllApiCread();
    this.getAllApiManagerData()
    this.getAllApiGroups();
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
    this.selectionError = false
  }

  setPlatform(platform: string) {
    this.selectedPlatform = platform;
  }

  showPassword: boolean = false;
  showLinkedinPassword: boolean = false;
  showLinkedinPagePassword: boolean = false;
  showFacebookPageId: boolean = false;
  showTwitterCustomerKey: boolean = false;
  showTwitterCustomerSecret: boolean = false;
  showTwitterAccessToken: boolean = false;
  showTwitterAccessSecret: boolean = false;
  showInstagramPageId: boolean = false;
  showInstagramAccessToken: boolean = false;
  showopenAIPassword: boolean = false;
  showAccessKey: boolean = false;
  showSecretKey: boolean = false;
  showclientinPassword: boolean = false;


  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  toggleLinkedinPassword() {
    this.showLinkedinPassword = !this.showLinkedinPassword;
  }
  toggleLinkedinPagePassword() {
    this.showLinkedinPagePassword = !this.showLinkedinPagePassword;
  }
  toggleFacebookPageId() {
    this.showFacebookPageId = !this.showFacebookPageId;
  }
  toggleTwitterCustomerKey() {
    this.showTwitterCustomerKey = !this.showTwitterCustomerKey;
  }

  toggleTwitterCustomerSecret() {
    this.showTwitterCustomerSecret = !this.showTwitterCustomerSecret;
  }

  toggleTwitterAccessToken() {
    this.showTwitterAccessToken = !this.showTwitterAccessToken;
  }

  toggleTwitterAccessSecret() {
    this.showTwitterAccessSecret = !this.showTwitterAccessSecret;
  }
  toggleInstagramPageId() {
    this.showInstagramPageId = !this.showInstagramPageId;
  }

  toggleInstagramAccessToken() {
    this.showInstagramAccessToken = !this.showInstagramAccessToken;
  }
  toggleopenAIPassword() {
    this.showopenAIPassword = !this.showopenAIPassword;
  }
  toggleAccessKey(): void {
    this.showAccessKey = !this.showAccessKey;
  }

  toggleSecretKey(): void {
    this.showSecretKey = !this.showSecretKey;
  }
  toggleclientinPassword(): void {
    this.isclientTokenTab = true
    this.showclientinPassword = !this.showclientinPassword;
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

  onSubmit() {
    if (this.socialForm.valid) {
      // Define the fields to update based on the active tab
      let fieldsToUpdate: string[] = [];

      switch (this.selectedPlatform) {
        case 'instagram':
          fieldsToUpdate = ['instagram_page_id', 'instagram_access_token'];
          break;
        case 'facebook':
          fieldsToUpdate = ['facebook_page_id', 'facebook_access_token'];
          break;
        case 'linkedin':
          fieldsToUpdate = ['linkedin_access_token', 'linkedin_page_id'];
          break;
        case 'twitter':
          fieldsToUpdate = ['twitter_customer_key', 'twitter_customer_secret', 'twitter_access_token', 'twitter_access_secret'];
          break;
        case 'openAI':
          fieldsToUpdate = ['openAI_access_token'];
          break;
        case 'aws':
          fieldsToUpdate = ['aws_access_key_id', 'aws_secret_access_key', 'aws_region', 'sender_email'];
          break;
        case 'access_token':
          fieldsToUpdate = ['access_token'];
          break;
        default:
          break;
      }

      // Update only the fields for the selected platform
      fieldsToUpdate.forEach((key) => {
        const value = this.socialForm.get(key)?.value;
        if (value) {
          this.service.updateApiCred(key, value).subscribe({
            next: (response) => {
              // console.log(response)
              this.showAlertMessage(`${response.message}`, "success", "check-circle");
            },
            error: (error) => {
              this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
              console.log(error);
            }
          });
        }
      });
    }
  }

  getAllApiCread() {
    this.service.getAllApiCred().subscribe({
      next: (response) => {
        // console.log(response.api_credentials);
        response.api_credentials.forEach((cred: any) => {
          if (this.socialForm.contains(cred.parameter)) {
            this.socialForm.get(cred.parameter)?.setValue(cred.decrypted_value);
          }
        });
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

  genrateAccessToken() {
    this.service.getClientAccessToken(this.ausData.id).subscribe({
      next: (response) => {
        // console.log(response.decrypted_token);
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        this.getAllApiCread()
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }


  get isPageSelected() {
    return this.fbForm.get('facebookAccountType')?.value === 'Page';
  }
  get isInstaPageSelected() {
    return this.instagramForm.get('instaAccountType')?.value === 'Page';
  }
  get isLinkedinPageSelected() {
    return this.linkedinForm.get('linkedinAccountType')?.value === 'Page';
  }


  facebookData: any[] = [];
  instagramData: any[] = [];
  twitterData: any[] = [];
  linkedinData: any[] = [];

  accountIdNameMap: { [key: string]: string } = {};
  accountTypeNameMap: { [key: string]: string } = {};
  accountLinkNameMap: { [key: string]: string } = {};
  accountPlatformNameMap: { [key: string]: string } = {};
  getAllApiManagerData() {
    this.service.getApiManage().subscribe({
      next: (response) => {
        console.log(response)
        // Clear existing arrays in case of reload
        this.facebookData = response.api_manage.filter((item: any) => item.platform === 'facebook');
        this.instagramData = response.api_manage.filter((item: any) => item.platform === 'instagram');
        this.twitterData = response.api_manage.filter((item: any) => item.platform === 'twitter');
        this.linkedinData = response.api_manage.filter((item: any) => item.platform === 'linkedin');

        console.log('Facebook:', this.facebookData);
        console.log('Instagram:', this.instagramData);
        console.log('Twitter:', this.twitterData);
        console.log('LinkedIn:', this.linkedinData);


        // Create a map: id -> name
        this.accountIdNameMap = response.api_manage.reduce((acc: any, item: any) => {
          acc[item.api_manage_id] = item.account_name;
          return acc;
        }, {} as { [key: string]: string });


        // Create a map: id -> type
        this.accountTypeNameMap = response.api_manage.reduce((acc: any, item: any) => {
          acc[item.api_manage_id] = item.account_type;
          return acc;
        }, {} as { [key: string]: string });

        // Create a map: id -> account_link
        this.accountLinkNameMap = response.api_manage.reduce((acc: any, item: any) => {
          acc[item.api_manage_id] = item.account_link;
          return acc;
        }, {} as { [key: string]: string });

        // Create a map: id -> platform
        this.accountPlatformNameMap = response.api_manage.reduce((acc: any, item: any) => {
          acc[item.api_manage_id] = item.platform;
          return acc;;
        }, {} as { [key: string]: string })

        console.log(this.accountPlatformNameMap)
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

  saveFbAccount() {
    if (this.fbForm.invalid) {
      this.fbForm.markAllAsTouched(); // to show all errors
      this.showAlertMessage("All field is required", "danger", "exclamation-octagon");
      return;
    }

    console.log(this.fbForm.value);
    const fbFormData = {
      account_name: this.fbForm.value.facebookAccountName,
      account_type: this.fbForm.value.facebookAccountType,
      facebook_page_id: this.fbForm.value.facebook_pageId,
      facebook_access_token: this.fbForm.value.facebookAccessToken,
      account_link: this.fbForm.value.facebookAccountLink,
      platform: this.fbForm.value.platform
    }

    this.service.addApiManage(fbFormData).subscribe({
      next: (response) => {
        console.log(response)
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        let ref = document.getElementById('fbClose');
        ref?.click();
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }

  saveInstaAccount() {
    if (this.instagramForm.invalid) {
      this.instagramForm.markAllAsTouched(); // to show all errors
      this.showAlertMessage("All field is required", "danger", "exclamation-octagon");
      return;
    }
    console.log(this.instagramForm.value);
    const instagramFormData = {
      account_name: this.instagramForm.value.instaAccountName,
      account_type: this.instagramForm.value.instaAccountType,
      insagram_page_id: this.instagramForm.value.insta_pageId,
      instagram_access_token: this.instagramForm.value.instaAccessToken,
      account_link: this.instagramForm.value.instaAccountLink,
      platform: this.instagramForm.value.platform
    }

    this.service.addApiManage(instagramFormData).subscribe({
      next: (response) => {
        console.log(response)
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        let ref = document.getElementById('inClose');
        ref?.click();
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }

  savelinkedinAccount() {
    if (this.linkedinForm.invalid) {
      this.linkedinForm.markAllAsTouched(); // to show all errors
      this.showAlertMessage("All field is required", "danger", "exclamation-octagon");
      return;
    }
    console.log(this.linkedinForm.value);
    const linkedinFormData = {
      account_name: this.linkedinForm.value.linkedinAccountName,
      account_type: this.linkedinForm.value.linkedinAccountType,
      linkedin_page_id: this.linkedinForm.value.linkedin_pageId,
      linkedin_access_token: this.linkedinForm.value.linkedinAccessToken,
      account_link: this.linkedinForm.value.linkedinAccountLink,
      platform: this.linkedinForm.value.platform
    }

    this.service.addApiManage(linkedinFormData).subscribe({
      next: (response) => {
        console.log(response)
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        let ref = document.getElementById('liClose');
        ref?.click();
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }


  savetwitterAccount() {
    if (this.twitterForm.invalid) {
      this.twitterForm.markAllAsTouched(); // to show all errors
      this.showAlertMessage("All field is required", "danger", "exclamation-octagon");
      return;
    }
    console.log(this.twitterForm.value);
    const twitterFormData = {
      account_name: this.twitterForm.value.twitterAccountName,
      account_type: this.twitterForm.value.twitterAccountType,
      twitter_customer_key: this.twitterForm.value.twitter_customer_key,
      twitter_customer_secret: this.twitterForm.value.twitter_customer_secret,
      twitter_access_token: this.twitterForm.value.twitter_access_token,
      twitter_access_secret: this.twitterForm.value.twitter_access_secret,
      account_link: this.twitterForm.value.twitterAccountLink,
      platform: 'twitter'
    }

    this.service.addApiManage(twitterFormData).subscribe({
      next: (response) => {
        console.log(response)
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        let ref = document.getElementById('twClose');
        ref?.click();
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }


  deleteFacebookAccount(apiId: any) {
    this.service.deleteApiManage(apiId, this.ausData.id).subscribe({
      next: (response) => {
        console.log(response)
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }
  deleteInstagramAccount(apiId: any) {
    this.service.deleteApiManage(apiId, this.ausData.id).subscribe({
      next: (response) => {
        console.log(response)
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }
  deleteLinkedinAccount(apiId: any) {
    this.service.deleteApiManage(apiId, this.ausData.id).subscribe({
      next: (response) => {
        console.log(response)
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }
  deleteTwitterAccount(apiId: any) {
    this.service.deleteApiManage(apiId, this.ausData.id).subscribe({
      next: (response) => {
        console.log(response)
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }


  // edit form open
  linkedinAccountId: any;
  addLinkedin() {
    this.isUpdate = false;
    this.isAdded = true;
    this.linkedinForm = this.fb.group({
      linkedinAccountName: ['', Validators.required],
      linkedinAccountType: ['Page'],
      linkedin_pageId: ['', Validators.required],
      linkedinAccessToken: ['', Validators.required],
      linkedinAccountLink: ['', Validators.required],
      platform: 'linkedin'
    });

    // Conditionally require pageId if account type is "Page"
    this.linkedinForm.get('linkedinAccountType')?.valueChanges.subscribe(type => {
      const pageIdControl = this.linkedinForm.get('linkedin_pageId');
      if (type === 'Page') {
        pageIdControl?.setValidators(Validators.required);
      } else {
        pageIdControl?.clearValidators();
      }
      pageIdControl?.updateValueAndValidity();
    });

  }

  editLinkedin(linkedinData: any) {
    console.log(linkedinData)
    let ref = document.getElementById('liOpen');
    ref?.click();
    this.isAdded = false;
    this.isUpdate = true;
    this.linkedinForm.patchValue({
      linkedinAccountName: linkedinData.account_name,
      linkedinAccountType: linkedinData.account_type,
      linkedin_pageId: linkedinData.linkedin_page_id,
      linkedinAccessToken: linkedinData.linkedin_access_token,
      linkedinAccountLink: linkedinData.account_link,
      platform: 'linkedin'
    })

    this.linkedinAccountId = linkedinData.api_manage_id
  }


  updatelinkedInAccount() {
    const linkedinFormData = {
      account_name: this.linkedinForm.value.linkedinAccountName,
      account_type: this.linkedinForm.value.linkedinAccountType,
      linkedin_page_id: this.linkedinForm.value.linkedin_pageId,
      linkedin_access_token: this.linkedinForm.value.linkedinAccessToken,
      account_link: this.linkedinForm.value.linkedinAccountLink,
      platform: this.linkedinForm.value.platform
    }

    this.service.updateApiManage(this.linkedinAccountId, this.ausData.id, linkedinFormData).subscribe({
      next: (response) => {
        console.log(response);
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        let ref = document.getElementById('liClose');
        ref?.click();
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }




  facebookAccountId: any;

  addFacebook() {
    this.isUpdate = false;
    this.isAdded = true;
    this.fbForm = this.fb.group({
      facebookAccountName: ['', Validators.required],
      facebookAccountType: ['Page'],
      facebook_pageId: ['', Validators.required],
      facebookAccessToken: ['', Validators.required],
      facebookAccountLink: ['', Validators.required],
      platform: 'facebook'
    });

    // Conditionally require pageId if account type is "Page"
    this.fbForm.get('facebookAccountType')?.valueChanges.subscribe(type => {
      const pageIdControl = this.fbForm.get('facebook_pageId');
      if (type === 'Page') {
        pageIdControl?.setValidators(Validators.required);
      } else {
        pageIdControl?.clearValidators();
      }
      pageIdControl?.updateValueAndValidity();
    });
  }

  editFacebook(facebookData: any) {
    console.log(facebookData)
    let ref = document.getElementById('fbOpen');
    ref?.click();
    this.isAdded = false;
    this.isUpdate = true;
    this.fbForm.patchValue({
      facebookAccountName: facebookData.account_name,
      facebookAccountType: facebookData.account_type,
      facebook_pageId: facebookData.facebook_page_id,
      facebookAccessToken: facebookData.facebook_access_token,
      facebookAccountLink: facebookData.account_link,
      platform: 'facebook'
    })

    this.facebookAccountId = facebookData.api_manage_id

  }

  updateFacebookAccount() {
    const fbFormData = {
      account_name: this.fbForm.value.facebookAccountName,
      account_type: this.fbForm.value.facebookAccountType,
      facebook_page_id: this.fbForm.value.facebook_pageId,
      facebook_access_token: this.fbForm.value.facebookAccessToken,
      account_link: this.fbForm.value.facebookAccountLink,
      platform: this.fbForm.value.platform
    }

    this.service.updateApiManage(this.facebookAccountId, this.ausData.id, fbFormData).subscribe({
      next: (response) => {
        console.log(response);
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        let ref = document.getElementById('fbClose');
        ref?.click();
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }

  // twitter
  twitterAccountId: any;
  addTwitter() {
    this.isUpdate = false;
    this.isAdded = true;
    this.twitterForm = this.fb.group({
      twitterAccountName: ['', Validators.required],
      twitterAccountType: ['Page'],
      twitter_customer_key: ['', Validators.required],
      twitter_customer_secret: ['', Validators.required],
      twitter_access_token: ['', Validators.required],
      twitter_access_secret: ['', Validators.required],
      twitterAccountLink: ['', Validators.required],
      platform: 'twitter'
    });


    // Conditionally require pageId if account type is "Page"
    this.twitterForm.get('twitterAccountType')?.valueChanges.subscribe(type => {
      const pageIdControl = this.twitterForm.get('twitter_pageId');
      if (type === 'Page') {
        pageIdControl?.setValidators(Validators.required);
      } else {
        pageIdControl?.clearValidators();
      }
      pageIdControl?.updateValueAndValidity();
    });
  }

  editTwitter(twitterData: any) {
    console.log(twitterData)
    let ref = document.getElementById('twOpen');
    ref?.click();
    this.isAdded = false;
    this.isUpdate = true;
    this.twitterForm.patchValue({
      twitterAccountName: twitterData.account_name,
      twitterAccountType: twitterData.account_type,
      twitter_customer_key: twitterData.twitter_customer_key,
      twitter_customer_secret: twitterData.twitter_customer_secret,
      twitter_access_token: twitterData.twitter_access_token,
      twitter_access_secret: twitterData.twitter_access_secret,
      twitterAccountLink: twitterData.account_link,
      platform: 'twitter'
    })

    this.twitterAccountId = twitterData.api_manage_id
  }


  updateTwitterAccount() {
    const twitterFormData = {
      account_name: this.twitterForm.value.twitterAccountName,
      account_type: this.twitterForm.value.twitterAccountType,
      twitter_customer_key: this.twitterForm.value.twitter_customer_key,
      twitter_customer_secret: this.twitterForm.value.twitter_customer_secret,
      twitter_access_token: this.twitterForm.value.twitter_access_token,
      twitter_access_secret: this.twitterForm.value.twitter_access_secret,
      account_link: this.twitterForm.value.twitterAccountLink,
      platform: 'twitter'
    }

    this.service.updateApiManage(this.twitterAccountId, this.ausData.id, twitterFormData).subscribe({
      next: (response) => {
        console.log(response);
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        let ref = document.getElementById('twClose');
        ref?.click();
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }

  // instagram
  instagramAccountId: any;
  addInstagram() {
    this.instagramForm = this.fb.group({
      instaAccountName: ['', Validators.required],
      instaAccountType: ['Page'],
      insta_pageId: ['', Validators.required],
      instaAccessToken: ['', Validators.required],
      instaAccountLink: ['', Validators.required],
      platform: 'instagram'
    });

    // Conditionally require pageId if account type is "Page"
    this.instagramForm.get('instaAccountType')?.valueChanges.subscribe(type => {
      const pageIdControl = this.instagramForm.get('insta_pageId');
      if (type === 'Page') {
        pageIdControl?.setValidators(Validators.required);
      } else {
        pageIdControl?.clearValidators();
      }
      pageIdControl?.updateValueAndValidity();
    });
  }

  editInstagram(instaData: any) {
    console.log(instaData)
    let ref = document.getElementById('inOpen');
    ref?.click();
    this.isAdded = false;
    this.isUpdate = true;
    this.instagramForm.patchValue({
      instaAccountName: instaData.account_name,
      instaAccountType: instaData.account_type,
      insta_pageId: instaData.instagram_page_id,
      instaAccessToken: instaData.instagram_access_token,
      instaAccountLink: instaData.account_link,
      platform: 'instagram'
    })

    this.instagramAccountId = instaData.api_manage_id
  }


  updateInstagramAccount() {
    const instagramFormData = {
      account_name: this.instagramForm.value.instaAccountName,
      account_type: this.instagramForm.value.instaAccountType,
      insagram_page_id: this.instagramForm.value.insta_pageId,
      instagram_access_token: this.instagramForm.value.instaAccessToken,
      account_link: this.instagramForm.value.instaAccountLink,
      platform: this.instagramForm.value.platform
    }

    this.service.updateApiManage(this.instagramAccountId, this.ausData.id, instagramFormData).subscribe({
      next: (response) => {
        console.log(response);
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        let ref = document.getElementById('inClose');
        ref?.click();
        this.getAllApiManagerData();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }

  selectedAccountIds: number[] = [];

  onAccountSelect(event: any): void {
    console.log(event.target.value)
    const id = +event.target.value;
    if (event.target.checked) {
      this.selectionError = false;
      this.selectedAccountIds.push(id);
    } else {
      this.selectedAccountIds = this.selectedAccountIds.filter(accId => accId !== id);
    }

    // console.log(this.selectedAccountIds)
  }


  addApiGroupManage() {
    const formData = {
      group_name: this.apiGroup.value.groupName,
      api_manage_id: this.selectedAccountIds.join(','),
      profile_link: ''
    }
    this.service.addApiGroup(formData, this.ausData.id).subscribe({
      next: (response) => {
        console.log(response)
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        let ref = document.getElementById('closeG');
        ref?.click();
        this.getAllApiGroups()
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }


  getAllApiGroups() {
    this.service.getApiGroups().subscribe({
      next: (response) => {
        console.log(response)
        this.allGroupData = response.api_groups
      },
      error: (error) => {
        console.log(error)
      }
    })
  }


  deleteApiGroup(groupId: any) {
    this.service.deleteApiGroup(groupId, this.ausData.id).subscribe({
      next: (response) => {
        console.log(response)
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        this.getAllApiGroups()
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }


  selectedIds: string[] = [];
  groupId: any;

  addGroupModel() {
    let ref = document.getElementById('gOpen');
    ref?.click();
    this.isAdded = true;
    this.isUpdate = false;

    this.apiGroup.patchValue({
      groupName: ''
    })
    this.selectedIds = [];
  }


  openGroupPopup(groupData: any) {
    console.log(groupData)
    let ref = document.getElementById('gOpen');
    ref?.click();

    this.isUpdate = true;
    this.isAdded = false;
    this.apiGroup.patchValue({
      groupName: groupData.group_name
    })

    this.selectedIds = groupData.api_manage_id;
    // console.log(this.selectedIds)
    this.groupId = groupData.api_groups_id
  }


  updateGroupData() {

    if (!this.validateSelection()) {
      this.showAlertMessage("Please select at least one account from any tab.", "danger", "exclamation-octagon");
      this.selectionError = true;
      return;
    }

    // Ensure both are arrays, default to empty if not
    const selectedAccountIds = Array.isArray(this.selectedAccountIds) ? this.selectedAccountIds : [];
    const selectedIds = Array.isArray(this.selectedIds) ? this.selectedIds : [];

    // Clean, convert to numbers, remove invalid or NaN
    const cleanedAccountIds = selectedAccountIds.map(id => +id).filter(id => !isNaN(id) && id > 0);
    const cleanedSelectedIds = selectedIds.map(id => +id).filter(id => !isNaN(id) && id > 0);

    // Merge without duplicates
    const updatedSet = new Set([...cleanedAccountIds, ...cleanedSelectedIds]);

    const formData = {
      api_groups_id: this.groupId,
      group_name: this.apiGroup.value.groupName,
      api_manage_id: Array.from(updatedSet).join(','), // e.g. "1,2,3"
      profile_link: ''
    };

    this.service.updateApiGroup(formData, this.ausData.id).subscribe({
      next: (response) => {
        console.log(response);
        this.showAlertMessage(`${response.message}`, "success", "check-circle");
        this.getAllApiGroups();
        document.getElementById('closeG')?.click();
      },
      error: (error) => {
        this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        console.log(error);
      }
    });
  }


  selectedGroup: any;
  activeTab: string = '';

  openGroupPopupTab(group: any): void {
    const modalElement = document.getElementById('open');
    modalElement?.click();

    this.selectedGroup = group;
    this.updateGroupedPlatformAccounts();
    // Code to open the modal, like using Bootstrap modal methods or Angular modal logic
  }


  // facebook code
  toggleStates: { [key: number]: boolean } = {};
  toggleStatesAcc: { [key: number]: boolean } = {};

  toggleField(index: number): void {
    this.toggleStates[index] = !this.toggleStates[index];
  }
  toggleFieldAccesstoken(index: number): void {
    // this.toggleStates[index] = !this.toggleStates[index];
    this.toggleStatesAcc[index] = !this.toggleStatesAcc[index];
  }

  // instagram code
  toggleStatesInsta: { [key: number]: boolean } = {};
  toggleStatesInstaAcc: { [key: number]: boolean } = {};

  toggleFieldInsta(index: number): void {
    this.toggleStatesInsta[index] = !this.toggleStatesInsta[index];
  }
  toggleFieldInstaAccesstoken(index: number): void {
    // this.toggleStates[index] = !this.toggleStates[index];
    this.toggleStatesInstaAcc[index] = !this.toggleStatesInstaAcc[index];
  }

  // linkedIn code
  toggleStateslinkedin: { [key: number]: boolean } = {};
  toggleStateslinkedinAcc: { [key: number]: boolean } = {};

  toggleFieldlinkedin(index: number): void {
    this.toggleStateslinkedin[index] = !this.toggleStateslinkedin[index];
  }
  toggleFieldlinkedinAccesstoken(index: number): void {
    // this.toggleStates[index] = !this.toggleStates[index];
    this.toggleStateslinkedinAcc[index] = !this.toggleStateslinkedinAcc[index];
  }




  // twitter code
  // twitter access token and  access secreat
  toggleStatestwitter: { [key: number]: boolean } = {};
  toggleStatestwitterAcc: { [key: number]: boolean } = {};

  toggleFieldtwitter(index: number): void {
    this.toggleStatestwitter[index] = !this.toggleStatestwitter[index];
  }
  toggleFieldtwitterAccesstoken(index: number): void {
    // this.toggleStates[index] = !this.toggleStates[index];
    this.toggleStatestwitterAcc[index] = !this.toggleStatestwitterAcc[index];
  }

  // twitter code
  // twitter customer key and  customer secreat
  toggleStatestwitterCK: { [key: number]: boolean } = {};
  toggleStatestwitterCSAcc: { [key: number]: boolean } = {};

  toggleFieldtwitterCK(index: number): void {
    this.toggleStatestwitterCK[index] = !this.toggleStatestwitterCK[index];
  }
  toggleFieldtwitterCS(index: number): void {
    // this.toggleStates[index] = !this.toggleStates[index];
    this.toggleStatestwitterCSAcc[index] = !this.toggleStatestwitterCSAcc[index];
  }


  validateSelection(): boolean {
    const allSelected = [
      ...(Array.isArray(this.selectedIds) ? this.selectedIds : []),
      ...(Array.isArray(this.selectedAccountIds) ? this.selectedAccountIds : [])
    ];

    const cleaned = allSelected.map(id => +id).filter(id => !isNaN(id) && id > 0);
    return cleaned.length > 0;
  }


  openInNewTab(url: string): void {
    // console.log(url);
    // Ensure URL is absolute
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }
    window.open(url, '_blank');
  }


  // getPlatformAccounts(platform: string): string[] {
  //   if (!this.selectedGroup?.api_manage_id) return [];

  //   const allAccountIds = this.selectedGroup.api_manage_id.split(',').map((id: any) => id.trim());

  //   return allAccountIds.filter((accountId: any) =>
  //     this.accountTypeNameMap[accountId] &&
  //     this.accountTypeNameMap[accountId].toLowerCase() === platform.toLowerCase()
  //   );
  // }
  groupedPlatformAccounts: { [platform: string]: { id: string, name: string, type: string, link: string }[] } = {};

  updateGroupedPlatformAccounts(): void {
    if (!this.selectedGroup?.api_manage_id) {
      this.groupedPlatformAccounts = {};
      return;
    }

    const accountIds = this.selectedGroup.api_manage_id.split(',').map((id: any) => id.trim());

    const grouped: { [platform: string]: { id: string, name: string, type: string, link: string }[] } = {};

    for (const id of accountIds) {
      const platform = this.accountPlatformNameMap[id]; // Facebook, Twitter, etc.
      const name = this.accountIdNameMap[id];
      const type = this.accountTypeNameMap[id]; // Page, Profile, etc.
      const link = this.accountLinkNameMap[id];

      if (!platform) continue;

      if (!grouped[platform]) {
        grouped[platform] = [];
      }

      grouped[platform].push({ id, name, type, link });
    }

    this.groupedPlatformAccounts = grouped;


    // Set active tab to first platform available:
    this.activeTab = Object.keys(grouped)[0] || '';
  }

  setActiveTab(platform: string) {
    this.activeTab = platform;
  }

  capitalizeFirstLetter(text: string): string {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

}

