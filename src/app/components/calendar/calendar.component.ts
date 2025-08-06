import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { FooterComponent } from '../footer/footer.component';
import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import { CalendarOptions } from '@fullcalendar/core';
import timeGridPlugin from '@fullcalendar/timegrid';
import { CommonModule } from '@angular/common';
import interactionPlugin from '@fullcalendar/interaction';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserServices } from '../../services/user.service';
import { Role } from '../../enum.role';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-calendar',
  imports: [RouterOutlet, HeaderComponent, SidebarComponent, FooterComponent, FullCalendarModule, CommonModule, ReactiveFormsModule],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.css'
})
export class CalendarComponent implements OnInit {

  currentDate: Date = new Date();
  addEventForm!: FormGroup;
  selectedMonthEvents: any[] = [];
  showPopup = false;
  events: any[] = []
  posts: any[] = []
  eventDate = '';
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: string = "";
  selectedEvent: any = null;
  isDropdownOpen = false;
  isUpdate: boolean = false;
  isAdded: boolean = false;
  activeDropdownIndex: number | null = null;
  ausData: any
  eventId: any;
  Role = Role;
  role: Role | null = null;
  schedulePost: any[] = []
  templatePost: any[] = []


  constructor(private fb: FormBuilder, private service: UserServices, private router: Router, private elementRef: ElementRef,
    private authService: AuthService
  ) { }

  ngOnInit() {
    this.role = this.authService.getRole();
    this.initilizeForm()
    this.getAllEvents();
    this.getAllScheduleData();
    this.getAllTemplatePost();
    this.isAdded = true;
    this.isUpdate = false
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
  }
  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  initilizeForm() {
    this.addEventForm = this.fb.group({
      title: ['', [Validators.required]],
      description: ['', [Validators.required]],
      date: [''],
      user_id: this.ausData?.id,
      user_role: this.ausData?.role,
      user_email: this.ausData?.email,
      user_name: this.ausData?.name,
    })
  }

  get f() {
    return this.addEventForm.controls;
  }

  getAllEvents() {
    this.service.getAllEvents().subscribe({
      next: (res) => {
        this.events = res.map((event: any) => ({
          id: event.id,
          title: event.title,
          date: event.date,
          description: event.description || 'No description',
          color: 'blue',
          type: 'event'
        }));

        this.updateCalendarEvents(); // ✅ Merge events and scheduled posts
      },
      error: (err) => console.error(err)
    });
  }

  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    firstDay: 1,
    dayHeaders: true,
    height: 'auto',
    contentHeight: 'auto',
    aspectRatio: 2.5, // Adjust for responsiveness
    headerToolbar: {
      left: '',
      center: '',
      right: 'prev,next'
    },
    initialDate: new Date(),
    datesSet: (info) => {
      this.currentDate = new Date(info.view.currentStart.getTime() + (new Date().getDate() - 1) * 86400000); // Update on navigation
    },
    editable: true,
    selectable: true,
    events: [...this.events, ...this.schedulePost, ...this.templatePost],
    dateClick: this.handleDateClick.bind(this),
    eventClick: this.handleEventClick.bind(this),
  };

  handleDateClick(arg: any) {
    this.initilizeForm()
    this.isAdded = true;
    this.isUpdate = false;
    const clickedDate = new Date(arg.dateStr);
    this.eventDate = arg.dateStr
    const today = new Date();
    if (clickedDate >= today) {
      // alert(`Date clicked: ${arg.dateStr}`);
      if (this.isAuthorized([Role.Admin, Role.Manager, Role.User])) {
        let ref = document.getElementById('add-event-modal');
        ref?.click();
      }
    }

  }

  getAllScheduleData() {
    this.service.getAllSchedulrPostData().subscribe({
      next: (response) => {
        console.log(response)
        this.schedulePost = response.scheduled_posts.map((post: any) => {
          const formattedDate = new Date(post.post_schedule_date_time).toISOString().split('T')[0];

          return {
            id: post.postid,
            title: post.post_title,
            start: formattedDate,
            allDay: true,
            type: 'schedulePost',
            color: post.post_status === 'Posted' ? 'green' : 'orange', // ✅ conditional color
          };
        });

        this.updateCalendarEvents();
      },
      error: (error) => console.log(error)
    });
  }


  getAllTemplatePost() {
    this.service.getAllTemplatePost().subscribe({
      next: (response) => {
        // console.log(response);

        this.templatePost = response.templates.map((post: any) => {
          const formattedDate = new Date(post.scheduled_date_time).toISOString().split('T')[0]; // Keep full date-time format

          return {
            id: post.template_id,
            title: post.template_title,
            start: formattedDate,
            allDay: true,
            type: 'templatePost',
            color: post.status === 'Posted' ? 'green' : 'orange', // ✅ conditional color
          };
        });

        this.updateCalendarEvents();
      },
      error: (error) => console.log(error)
    });
  }

  // Utility Function: Combine Events and Scheduled Posts
  updateCalendarEvents() {
    this.calendarOptions = {
      ...this.calendarOptions,
      events: [...this.events, ...this.schedulePost, ...this.templatePost]
    };
  }

  addEvents() {
    const requiredFields = ['title', 'description'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.addEventForm.controls[field] && this.addEventForm.controls[field].invalid) {
        this.addEventForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });

    // If any required field is invalid, show an alert and stop execution
    if (isInvalid || !this.addEventForm.valid) {
      this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
      console.log('Some required fields are invalid, stopping API call.');
      return;
    }

    const event = {
      title: this.addEventForm.value.title,
      description: this.addEventForm.value.description,
      date: this.eventDate,
      current_userid: this.ausData.id,
      user_role: this.ausData.role,
      user_email: this.ausData.email,
      user_name: this.ausData.name,
    }
    this.service.addEventData(event).subscribe({
      next: (res) => {
        // console.log(res)
        this.showAlertMessage("Event Added successfully!", "success", "check-circle");
        let ref = document.getElementById('close');
        ref?.click();
        this.addEventForm.reset();
        this.getAllEvents();
      },
      error: (error) => {
        console.log(error)
        this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
      }
    })
  }

  genratePostEvent() {
    const requiredFields = ['title', 'description'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.addEventForm.controls[field] && this.addEventForm.controls[field].invalid) {
        this.addEventForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });
    // If any required field is invalid, show an alert and stop execution
    if (isInvalid || !this.addEventForm.valid) {
      this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
      console.log('Some required fields are invalid, stopping API call.');
      return;
    }
    if (this.isUpdate === false) {
      const event = {
        title: this.addEventForm.value.title,
        description: this.addEventForm.value.description,
        date: this.eventDate,
        current_userid: this.ausData.id,
        user_role: this.ausData.role,
        user_email: this.ausData.email,
        user_name: this.ausData.name,
      }
      this.service.addEventData(event).subscribe({
        next: (res) => {
          // console.log(res)
          this.showAlertMessage("Event Added successfully!", "success", "check-circle");
          let ref = document.getElementById('close');
          ref?.click();
          this.getAllEvents();
          // console.log(event)
          this.router.navigateByUrl('/generate-post', { state: { event: event } });
        },
        error: (error) => {
          console.log(error)
          this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
        }
      })
    }
    else if (this.isUpdate === true) {
      const userData = {
        current_userid: this.ausData.id,
        user_role: this.ausData.role,
        user_email: this.ausData.email,
        user_name: this.ausData.name,
      }
      this.service.updateEventById(this.selectedEvent.id, this.addEventForm.value, userData).subscribe({
        next: (res) => {
          // console.log(res)
          this.getAllEvents();
          this.showAlertMessage("Event Update successfully!", "success", "check-circle");
          let ref = document.getElementById('close');
          ref?.click();
          // console.log(this.addEventForm.value)
          this.router.navigateByUrl('/generate-post', { state: { event: this.addEventForm.value } });
        },
        error: (error) => {
          console.log(error)
          this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
        }
      })
    }
  }

  handleEventClick(clickInfo: any) {
    // console.log(clickInfo)
    const eventType = clickInfo.event.extendedProps.type;
    if (eventType === 'event') {
      this.isAdded = false;
      this.isUpdate = true;
      let ref = document.getElementById('add-event-modal');
      ref?.click();
      this.selectedEvent = {
        id: clickInfo.event.id,
        title: clickInfo.event.title,
        date: clickInfo.event.startStr,
        description: clickInfo.event.extendedProps.description
      };
      this.addEventForm.patchValue({
        title: clickInfo.event.title,
        date: clickInfo.event.startStr,
        description: clickInfo.event.extendedProps.description
      });
    } else if (eventType === 'schedulePost') {
      const postId = clickInfo.event.id;
      this.router.navigate(['/post-details'], { state: { postId: postId } });
    } else if (eventType === 'templatePost') {
      const tempId = clickInfo.event.id;
      this.router.navigate(['/view-template-post'], { state: { tempId: tempId } });
    }
  }

  updateEvent(event: any) {
    this.closePopup()
    this.isAdded = false;
    this.isUpdate = true;
    let ref = document.getElementById('add-event-modal');
    ref?.click();
    this.selectedEvent = {
      id: event.id,
      title: event.title,
      date: event.date,
      description: event.description
    };
    this.addEventForm.patchValue({
      title: event.title,
      date: event.date,
      description: event.description
    })
  }

  genrateEvent(event: any) {
    this.closePopup()
    this.router.navigateByUrl('/generate-post', { state: { event: event } });
  }

  updateEventById() {
    const userData = {
      current_userid: this.ausData.id,
      user_role: this.ausData.role,
      user_email: this.ausData.email,
      user_name: this.ausData.name,
    }
    this.service.updateEventById(this.selectedEvent.id, this.addEventForm.value, userData).subscribe({
      next: (res) => {
        // console.log(res)
        this.getAllEvents();
        this.showAlertMessage("Event Update successfully!", "success", "check-circle");
        let ref = document.getElementById('close');
        ref?.click();
      },
      error: (error) => {
        console.log(error)
        this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
      }
    })

  }

  deleteEventById(eventId: any) {
    this.eventId = eventId;
    this.closeDialog()
    let ref = document.getElementById('delete');
    ref?.click()
  }

  openDeletePopup() {
    this.eventId = this.selectedEvent.id;
    this.closeDialog()
    let ref = document.getElementById('delete');
    ref?.click()
  }

  confirmDelete() {
    // console.log(this.selectedEvent.id)
    if (this.eventId != null) {
      this.service.deleteEventById(this.eventId, this.ausData.id).subscribe({
        next: (response) => {
          // console.log(response)
          this.showAlertMessage(response.message, "success", "check-circle");
          this.getAllEvents()
          let ref = document.getElementById('delete-close');
          ref?.click()
        },
        error: (error) => {
          console.log(error)
          this.showAlertMessage("Error saving post. Please try again.", "danger", "exclamation-octagon");
        }
      })
    }
  }

  showUpcomingEvents() {
    this.activeDropdownIndex = null
    if (this.events.length === 0) {
      this.showAlertMessage("No upcoming events.", "danger", "exclamation-octagon");
      return;
    }
    const today = new Date();
    this.selectedMonthEvents = this.events.filter(event => new Date(event.date) >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());;
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
  }

  closeDialog() {
    let ref = document.getElementById('close');
    ref?.click()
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

  toggleOptionDropdown(index: number, event: Event) {
    event.stopPropagation(); // Prevent event from bubbling up
    this.activeDropdownIndex = this.activeDropdownIndex === index ? null : index;
  }

  isAuthorized(allowedRoles: Role[]): boolean {
    return this.authService.isAuthorized(allowedRoles);
  }
}
