import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class UserServices {
  private apiUrl = environment.backendApiUrl;
  private http = inject(HttpClient);

  constructor() { }

  getUserList(current_userid: any): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_aus_users`, {
      params: {
        current_userid: current_userid,
      }
    })
  }

  // get paramaters
  getAllParameters(): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const data = ausData ? JSON.parse(ausData) : null;
    return this.http.get(`${this.apiUrl}/get_parameters`, {
      params: {
        current_userid: data.id
      }
    })
  }

  // post genrate post
  postGenratePost(data: any, current_userid: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/generate_post`, data, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: current_userid
      },
      responseType: 'text'
    })
  }

  // post genrate post
  postReGenratePost(data: any, current_userid: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/regenerate_post`, data, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: current_userid
      },
      responseType: 'text'
    })
  }

  // post add post
  addPostData(post: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const parsedAusData = ausData ? JSON.parse(ausData) : null;
    if (!parsedAusData) {
      console.error('Session data missing!');
      return throwError(() => new Error('Session data missing!'));
    }

    return this.http.post(`${this.apiUrl}/add_post`, post, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: post.user_id,
        user_email: post.user_email,
        user_name: post.user_name,
        user_role: post.user_role,
        user_action: post.post_status == 'Schedule Post' ? 'Post scheduled' : 'Post draft Saved',
      }
    })
  }

  // get all post
  getAllPosts(current_userid: any): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_posts`, {
      params: {
        current_userid: current_userid,
      }
    })
  }

  // event api

  // get all event api
  getAllEvents(): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_events`)
  }

  // post event api
  addEventData(event: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const parsedAusData = ausData ? JSON.parse(ausData) : null;
    if (!parsedAusData) {
      console.error('Session data missing!');
      return throwError(() => new Error('Session data missing!'));
    }
    return this.http.post(`${this.apiUrl}/add_event`, event, {
      headers: { 'Content-Type': 'application/json' },
      responseType: 'text',
      params: {
        current_userid: event.current_userid,
        user_email: event.user_email,
        user_name: event.user_name,
        user_role: event.user_role,
        user_action: "Event Added",
      }
    })
  }
  // update event data
  updateEventById(id: any, event: any, currentUserData: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const parsedAusData = ausData ? JSON.parse(ausData) : null;
    if (!parsedAusData) {
      console.error('Session data missing!');
      return throwError(() => new Error('Session data missing!'));
    }
    return this.http.put(`${this.apiUrl}/update_event_by_id/` + id, event, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: currentUserData.current_userid,
        user_email: currentUserData.user_email,
        user_name: currentUserData.user_name,
        user_role: currentUserData.user_role,
        user_action: 'Event Updated',
      },
      responseType: 'text'
    })
  }

  // post add user
  addUserData(user: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const parsedAusData = ausData ? JSON.parse(ausData) : null;
    if (!parsedAusData) {
      console.error('Session data missing!');
      return throwError(() => new Error('Session data missing!'));
    }
    return this.http.post(`${this.apiUrl}/add_aus_users`, user, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: user.user_id,
        user_email: user.user_email,
        user_name: user.user_name,
        user_role: user.user_role,
        user_action: 'User Created',
      },
      responseType: 'text'
    })
  }

  // get post by id
  getPostById(postId: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const data = ausData ? JSON.parse(ausData) : null;
    return this.http.get(`${this.apiUrl}/get_post_by_id/` + postId, {
      headers: { 'Content-Type': 'application/json' },
      params: { current_userid: data.id }
    })
  }

  // update event data
  updatePostById(postid: any, post: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const parsedAusData = ausData ? JSON.parse(ausData) : null;
    if (!parsedAusData) {
      console.error('Session data missing!');
      return throwError(() => new Error('Session data missing!'));
    }
    return this.http.put(`${this.apiUrl}/update_post_by_id/` + postid, post, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: post.user_id,
        user_email: post.user_email,
        user_name: post.user_name,
        user_role: post.user_role
      }
    })
  }

  // update aus users by id
  updateAusUserById(userId: any, user: any) {
    return this.http.put(`${this.apiUrl}/update_aus_users_by_id/` + userId, user, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: user.current_userid,
        user_id: user.user_id,
        user_email: user.user_email,
        user_name: user.user_name,
        user_role: user.user_role,
        user_action: 'User Updated',
      },
      responseType: 'text'
    })
  }
  // update user name to header
  private dataSubject = new BehaviorSubject<any>(null);
  sharedData$ = this.dataSubject.asObservable();

  // Method to update data
  updateData(newData: any) {
    this.dataSubject.next(newData);
  }

  // change password by id
  changePasswordById(data: any) {
    return this.http.put(`${this.apiUrl}/change_password_by_id`, data, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        user_id: Number(data.user_id) || 0,
        old_password: data.old_password,
        new_password: data.new_password,
      },
    })
  }

  // upload post image
  uploadPostImage(files: File[], imgType: string, user_id: any): Observable<any> {
    const formData = new FormData();

    files.forEach(file => {
      formData.append('files', file); // ✅ key is `files`, matches FastAPI param
    });

    formData.append('img_type', imgType);
    formData.append('user_id', user_id);

    return this.http.post(`${this.apiUrl}/upload_img`, formData);
  }

  // upload post image
  uploadProfileImage(files: File[], imgType: string, user_id: any): Observable<any> {
    const formData = new FormData();

    files.forEach(file => {
      formData.append('files', file); // `files` should match backend param name
    });

    formData.append('img_type', imgType);
    formData.append('user_id', user_id);

    return this.http.post(`${this.apiUrl}/upload_img`, formData);
  }


  // delete profile image by user id
  deleteProfileImageByUserId(user_id: any, data: any): Observable<any> {
    const params = new HttpParams().set('user_id', user_id.toString());
    return this.http.delete(`${this.apiUrl}/delete_img_by_id`, {
      params: {
        current_userid: data.user_id,
        user_id: data.user_id,
        user_email: data.user_email,
        user_name: data.user_name,
        user_role: data.user_role,
      },
    })
  }

  // get post by id
  getUsersById(userId: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const data = ausData ? JSON.parse(ausData) : null;
    return this.http.get(`${this.apiUrl}/get_aus_users_by_id/` + userId, {
      headers: { 'Content-Type': 'application/json' },
      params: { current_userid: data.id }
    })
  }

  // get client data
  getClientData(): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_client_data`)
  }


  // add parameter data
  addParameterData(prameter: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/add_para`, prameter, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: prameter.current_userid,
        user_email: prameter.user_email,
        user_name: prameter.user_name,
        user_role: prameter.user_role,
      },
    })
  }


  // updateparameter data
  updateParameterData(prameterData: any, user_id: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/update_para_by_para_type`, prameterData, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: user_id,
      },
    })
  }

  // remove paramaters
  deleteParameterById(parameterId: any, user_id: any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete_para_by_id/` + parameterId, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: user_id,
      },
    })
  }

  // delete Aus User By Id
  deleteUserById(userId: any, user_id: any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete_aus_user_by_id/` + userId, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: user_id,
      },
    })
  }

  // delete post By Id
  deletePostById(postId: any, user_id: any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete_post_by_id/` + postId, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: user_id,
      },
    })
  }

  // delete event By Id
  deleteEventById(eventId: any, user_id: any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete_event_by_id/` + eventId, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: user_id,
      },
    })
  }


  // updateparameter data
  resetPasswordByIdAdmin(current_userid: any, user_id: any): Observable<any> {
    const params = new HttpParams()
      .set('current_userid', current_userid)
      .set('user_id', user_id);

    return this.http.put(`${this.apiUrl}/change_pass_by_id_admin`, {}, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      params: params
    });
  }

  // get paramaters
  getAlllogs(): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_logs`)
  }

  // get latest_five_posts
  getlatestfiveposts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/latest_five_posts`)
  }
  // get paramaters
  getpostcount(current_userid: any): Observable<any> {
    return this.http.get(`${this.apiUrl}/post_count`, {
      params: {
        current_userid: current_userid,
      }
    })
  }

  // template data
  addTemplateData(tempData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/add_template`, tempData, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: tempData.current_userid,
      },
    })
  }

  // update aus users by id
  updateTemplateById(tempId: any, tempData: any) {
    return this.http.put(`${this.apiUrl}/update_template_by_id/` + tempId, tempData, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: tempData.current_userid,
      }
    })
  }

  deleteTemplateById(tempId: any, user_id: any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete_template_by_id/` + tempId, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: user_id,
      },
    })
  }
  // get template by id
  getTemplateById(tempId: any): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_template_by_id/` + tempId, {
      headers: { 'Content-Type': 'application/json' }
    })
  }

  // get paramaters
  getAllTemplateData(): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_templates`)
  }
  // get reports
  getReportsData(current_userid: any): Observable<any> {
    return this.http.get(`${this.apiUrl}/post_by_users`, {
      params: { current_userid: current_userid }
    })
  }

  // Image is prent or not
  checkImageIsPresent(imgData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/check_img_present`, imgData, {
      headers: { 'Content-Type': 'application/json' },
    })
  }

  // Image is prent or not
  checkTemplateImageIsPresent(imgData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/image_present_template`, imgData, {
      headers: { 'Content-Type': 'application/json' },
    })
  }


  // get template Post
  getAllTemplatePost(): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_template_posts`)
  }

  deleteTemplatePostById(tempPostId: any, current_userid: any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete_template_post_by_id/` + tempPostId, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: current_userid,
      },
    })
  }

  getTemplatePostById(tempId: any): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_template_post_by_id/` + tempId, {
      headers: { 'Content-Type': 'application/json' }
    })
  }


  // Method to update API credential
  updateApiCred(parameter: string, paramValue: string): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const data = ausData ? JSON.parse(ausData) : null;
    const body = {
      parameter: parameter,
      param_value: paramValue
    };
    return this.http.put(`${this.apiUrl}/update_api_cred`, body, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: data.id
      }
    })
  }

  getAllApiCred(): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_api_cred1`, {
      headers: { 'Content-Type': 'application/json' }
    })
  }


  getClientAccessToken(current_userid: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/access_token`, current_userid, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: current_userid
      }
    })
  }


  updateTemplatePostById(tempId: any, tempData: any) {
    return this.http.put(`${this.apiUrl}/update_template_post_by_id/` + tempId, tempData, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: tempData.current_userid,
      }
    })
  }

  getAllSchedulrPostData(): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_posts_post_status`, {
      headers: { 'Content-Type': 'application/json' }
    })
  }

  regenratedTemplate(tempData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/regenerate_template`, tempData, {
      headers: { 'Content-Type': 'application/json' },
    })
  }

  // upload post image
  uploadTemplatePostImage(files: File[], templateId: any, user_id: any): Observable<any> {
    const formData = new FormData();

    // Append all files to FormData
    files.forEach(file => {
      formData.append('files', file);  // Use a common name like 'files'
    });

    // Append template_id and current_user_id to FormData
    formData.append('template_id', templateId);
    formData.append('current_user_id', user_id);

    return this.http.post(`${this.apiUrl}/upload_template_img`, formData);
  }

  deleteMultipleTemplatePostsImage(imageNames: string[]) {
    return this.http.delete(`${this.apiUrl}/delete_multi_posts`, {
      body: imageNames
    });
  }

  deleteMultipleGenratePostsImage(imageNames: string[]) {
    return this.http.delete(`${this.apiUrl}/delete_multiple_images`, {
      body: imageNames
    });
  }

  // check if email exist or not
  checkEmailExistOrNot(emailId: any, current_userid: any): Observable<any> {
    const formData = {
      email: emailId,
      current_userid: current_userid
    }
    return this.http.post(`${this.apiUrl}/check_if_email_exists`, formData, {
      headers: { 'Content-Type': 'application/json' },
    })
  }

  getAllLogsLimits(offset: number, limit: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/latest_logs`, {
      params: { offset, limit }
    });
  }


  getTotalLogs(): Observable<{ total_logs: number }> {
    return this.http.get<{ total_logs: number }>(`${this.apiUrl}/logs/count`);
  }


  // error logs api
  getAllApiErrorLogData(): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const data = ausData ? JSON.parse(ausData) : null;
    return this.http.get(`${this.apiUrl}/get_error_logs`, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: data.id,
      }
    })
  }


  addInstantPostData(post: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const parsedAusData = ausData ? JSON.parse(ausData) : null;
    if (!parsedAusData) {
      console.error('Session data missing!');
      return throwError(() => new Error('Session data missing!'));
    }

    return this.http.post(`${this.apiUrl}/post_now`, post, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: parsedAusData.id,
      }
    })
  }


  addInstantTemplatePostData(post: any, tempId: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const parsedAusData = ausData ? JSON.parse(ausData) : null;
    if (!parsedAusData) {
      console.error('Session data missing!');
      return throwError(() => new Error('Session data missing!'));
    }

    return this.http.post(`${this.apiUrl}/template_post_now`, post, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        template_id: tempId,
        current_userid: parsedAusData.id,
      }
    })
  }

  getApiCallLogsError(errorId: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const parsedAusData = ausData ? JSON.parse(ausData) : null;
    return this.http.get(`${this.apiUrl}/get_error_log_by_id/` + errorId, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: parsedAusData.id,
      }
    })
  }

  // update event data
  updateInstantPostById(postid: any, post: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const parsedAusData = ausData ? JSON.parse(ausData) : null;
    if (!parsedAusData) {
      console.error('Session data missing!');
      return throwError(() => new Error('Session data missing!'));
    }
    return this.http.put(`${this.apiUrl}/update_by_id_post_now/` + postid, post, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: post.user_id,
        user_email: post.user_email,
        user_name: post.user_name,
        user_role: post.user_role
      }
    })
  }


  addDuplicatedPostData(postId: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData');
    const parsedAusData = ausData ? JSON.parse(ausData) : null;

    if (!parsedAusData) {
      console.error('Session data missing!');
      return throwError(() => new Error('Session data missing!'));
    }

    const params = {
      postid: postId,
      current_userid: parsedAusData.id,
    };

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post(`${this.apiUrl}/duplicate_posts`, {}, { headers, params });
  }


  addDuplicatedTemplatePostData(tempId: any): Observable<any> {
    const ausData = sessionStorage.getItem('ausData');
    const parsedAusData = ausData ? JSON.parse(ausData) : null;

    if (!parsedAusData) {
      console.error('Session data missing!');
      return throwError(() => new Error('Session data missing!'));
    }

    const params = {
      template_id: tempId,
      current_userid: parsedAusData.id,
    };

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post(`${this.apiUrl}/duplicate_template_posts`, {}, { headers, params });
  }




  // post facebook genrate post
  postGenrateFacebookPostContent(data: any, current_userid: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/create_facebook_posts`, data, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: current_userid
      },
      responseType: 'text'
    })
  }

  // post instagram genrate post
  postGenrateInstagramPostContent(data: any, current_userid: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/create_instagram_posts`, data, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: current_userid
      },
      responseType: 'text'
    })
  }

  // post twitter genrate post
  postGenrateTwitterPostContent(data: any, current_userid: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/create_twitter_posts`, data, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: current_userid
      },
      responseType: 'text'
    })
  }

  // post linkedin genrate post
  postGenrateLinkedInPostContent(data: any, current_userid: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/create_linkedin_posts`, data, {
      headers: { 'Content-Type': 'application/json' },
      params: {
        current_userid: current_userid
      },
      responseType: 'text'
    })
  }

  // group api


  getApiGroups(): Observable<any> {
    const ausData = sessionStorage.getItem('ausData');
    const parsedAusData = ausData ? JSON.parse(ausData) : null;
    return this.http.get(`${this.apiUrl}/get_api_groups`, {
      params: {
        current_userid: parsedAusData.id,
      }
    });
  }


  updateApiGroup(data: any, current_userid: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/update_api_groups_id`, data, {
      params: {
        current_userid: current_userid
      }
    });
  }


  deleteApiGroup(api_groups_id: number, current_userid: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete_api_groups_id`, {
      params: {
        api_groups_id: api_groups_id,
        current_userid: current_userid
      }
    });
  }


  addApiGroup(payload: {
    group_name: string;
    api_manage_id: string;
    profile_link: string;
  }, current_userid: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/add_api_groups`, payload, {
      params: { current_userid: current_userid }
    });
  }


  // api key mangement

  addApiManage(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/add_api_manage`, payload);
  }


  getApiManage(): Observable<any> {
    const ausData = sessionStorage.getItem('ausData')
    const user = ausData ? JSON.parse(ausData) : null;
    return this.http.get(`${this.apiUrl}/get_api_manage`, {
      params: { current_userid: user.id }
    });
  }


  updateApiManage(
    api_manage_id: number,
    current_userid: number,
    data: any
  ): Observable<any> {
    return this.http.put(`${this.apiUrl}/update_api_manage_id`, data, {
      params: {
        api_manage_id,
        current_userid
      }
    });
  }


  deleteApiManage(api_manage_id: number, current_userid: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete_api_manage_id`, {
      params: {
        api_manage_id,
        current_userid
      }
    });
  }



  uploadDocument(
    current_userid: number,
    id: number,
    type: 'post',
    file: File
  ): Observable<any> {
    const formData = new FormData();
    formData.append('current_userid', current_userid.toString());
    formData.append('id', id.toString());
    formData.append('type', type);
    formData.append('document', file);

    return this.http.post<any>(this.apiUrl + '/upload_document', formData);
  }
  
}





