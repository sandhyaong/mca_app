--
-- PostgreSQL database dump
--

-- Dumped from database version 17.3
-- Dumped by pg_dump version 17.3

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: SequelizeMeta; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."SequelizeMeta" (
    name character varying(255) NOT NULL
);


ALTER TABLE public."SequelizeMeta" OWNER TO postgres;

--
-- Name: api_cred; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.api_cred (
    parameter_id integer NOT NULL,
    parameter text NOT NULL,
    param_value text NOT NULL,
    related_id integer
);


ALTER TABLE public.api_cred OWNER TO postgres;

--
-- Name: api_cred_parameter_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.api_cred_parameter_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.api_cred_parameter_id_seq OWNER TO postgres;

--
-- Name: api_cred_parameter_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.api_cred_parameter_id_seq OWNED BY public.api_cred.parameter_id;


--
-- Name: api_groups; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.api_groups (
    api_groups_id integer NOT NULL,
    group_name character varying(255),
    api_manage_id text,
    profile_link text
);


ALTER TABLE public.api_groups OWNER TO postgres;

--
-- Name: api_groups_api_groups_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.api_groups_api_groups_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.api_groups_api_groups_id_seq OWNER TO postgres;

--
-- Name: api_groups_api_groups_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.api_groups_api_groups_id_seq OWNED BY public.api_groups.api_groups_id;


--
-- Name: api_manage; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.api_manage (
    api_manage_id integer NOT NULL,
    account_name character varying(255),
    account_type character varying(255),
    insagram_page_id text,
    instagram_access_token text,
    facebook_page_id text,
    facebook_access_token text,
    linkedin_page_id text,
    linkedin_access_token text,
    twitter_customer_key text,
    twitter_customer_secret text,
    twitter_access_token text,
    twitter_access_secret text,
    platform character varying(255),
    account_link text
);


ALTER TABLE public.api_manage OWNER TO postgres;

--
-- Name: api_manage_api_manage_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.api_manage_api_manage_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.api_manage_api_manage_id_seq OWNER TO postgres;

--
-- Name: api_manage_api_manage_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.api_manage_api_manage_id_seq OWNED BY public.api_manage.api_manage_id;


--
-- Name: aus_users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.aus_users (
    user_id integer NOT NULL,
    email character varying(255) NOT NULL,
    name character varying(255) NOT NULL,
    role character varying(100) NOT NULL,
    user_type character varying(100) NOT NULL,
    accesses character varying(255) NOT NULL,
    password_hash text NOT NULL,
    date_created timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    date_last_updated timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    manager_id integer,
    active integer,
    profile_img character varying(500)
);


ALTER TABLE public.aus_users OWNER TO postgres;

--
-- Name: aus_users_user_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.aus_users_user_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.aus_users_user_id_seq OWNER TO postgres;

--
-- Name: aus_users_user_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.aus_users_user_id_seq OWNED BY public.aus_users.user_id;


--
-- Name: client_data; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.client_data (
    id integer NOT NULL,
    data jsonb NOT NULL,
    added_date date DEFAULT CURRENT_DATE
);


ALTER TABLE public.client_data OWNER TO postgres;

--
-- Name: client_data_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.client_data_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.client_data_id_seq OWNER TO postgres;

--
-- Name: client_data_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.client_data_id_seq OWNED BY public.client_data.id;


--
-- Name: error_logs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.error_logs (
    id integer NOT NULL,
    error_code character varying,
    api_name character varying,
    page_name text,
    current_date_time timestamp without time zone DEFAULT now(),
    desc_apierror text
);


ALTER TABLE public.error_logs OWNER TO postgres;

--
-- Name: error_logs_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.error_logs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.error_logs_id_seq OWNER TO postgres;

--
-- Name: error_logs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.error_logs_id_seq OWNED BY public.error_logs.id;


--
-- Name: events; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.events (
    id integer NOT NULL,
    title character varying(255),
    description text,
    date date,
    post_generated text
);


ALTER TABLE public.events OWNER TO postgres;

--
-- Name: events_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.events_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.events_id_seq OWNER TO postgres;

--
-- Name: events_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.events_id_seq OWNED BY public.events.id;


--
-- Name: logs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.logs (
    id integer NOT NULL,
    date timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    log_details text,
    post_id integer,
    event_id integer,
    user_id integer,
    user_email character varying(100),
    user_name character varying(100),
    user_role character varying(50),
    user_action character varying(100),
    current_userid integer,
    para_id integer,
    template_id integer,
    template_posts_id integer,
    api_cred character varying(255)
);


ALTER TABLE public.logs OWNER TO postgres;

--
-- Name: logs_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.logs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.logs_id_seq OWNER TO postgres;

--
-- Name: logs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.logs_id_seq OWNED BY public.logs.id;


--
-- Name: news_items; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.news_items (
    newsid integer NOT NULL,
    newspull_date date,
    article_title text,
    article_content text,
    article_url text,
    article_image text,
    article_posted_date timestamp without time zone,
    article_summary text
);


ALTER TABLE public.news_items OWNER TO postgres;

--
-- Name: news_items_newsid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.news_items_newsid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.news_items_newsid_seq OWNER TO postgres;

--
-- Name: news_items_newsid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.news_items_newsid_seq OWNED BY public.news_items.newsid;


--
-- Name: parameter; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.parameter (
    paraid integer NOT NULL,
    param_type character varying(100) NOT NULL,
    param_value text NOT NULL
);


ALTER TABLE public.parameter OWNER TO postgres;

--
-- Name: parameter_paraid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.parameter_paraid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.parameter_paraid_seq OWNER TO postgres;

--
-- Name: parameter_paraid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.parameter_paraid_seq OWNED BY public.parameter.paraid;


--
-- Name: posts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.posts (
    postid integer NOT NULL,
    post_schedule_date_time timestamp without time zone,
    post_posted_date_time timestamp without time zone,
    post_img_url text,
    post_goal text,
    posting_platform character varying(100),
    tonality character varying(255),
    target_audience text,
    post_content text NOT NULL,
    post_status character varying(50),
    newsid integer,
    generated_hashtags text,
    posted_by character varying(100),
    schedule_by character varying(100),
    post_title character varying(255),
    post_source character varying(255),
    post_instructions text,
    eventid integer,
    time_zone character varying(255),
    posted boolean DEFAULT false,
    chatgpt_model character varying(255),
    image_url text,
    posting_for text,
    facebook_image_url text,
    facebook_image_upload text,
    facebook_video_url text,
    insta_image_url text,
    insta_image_upload text,
    insta_video_url text,
    linkedin_image_url text,
    linkedin_image_upload text,
    linkedin_video_url text,
    linkedin_docs text,
    twitter_image_url text,
    twitter_image_upload text,
    twitter_video_url text,
    facebook_content text,
    twitter_content text,
    insta_content text,
    linkedin_content text,
    api_group_ids text
);


ALTER TABLE public.posts OWNER TO postgres;

--
-- Name: posts_postid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.posts_postid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.posts_postid_seq OWNER TO postgres;

--
-- Name: posts_postid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.posts_postid_seq OWNED BY public.posts.postid;


--
-- Name: template; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.template (
    template_id integer NOT NULL,
    template_title character varying(255) NOT NULL,
    template_content text,
    template_params text,
    created_date timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    added_by integer NOT NULL,
    chatgpt_model character varying(255)
);


ALTER TABLE public.template OWNER TO postgres;

--
-- Name: template_posts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.template_posts (
    template_id integer NOT NULL,
    template_title text NOT NULL,
    template_content text NOT NULL,
    template_img text,
    created timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    chatgpt_model character varying(255),
    scheduled_date_time timestamp without time zone,
    time_zone character varying(255),
    status character varying(255),
    posted boolean DEFAULT false,
    template_platform character varying(255),
    image_url text,
    posting_for text,
    facebook_image_url text,
    facebook_image_upload text,
    facebook_video_url text,
    insta_image_url text,
    insta_image_upload text,
    insta_video_url text,
    linkedin_image_url text,
    linkedin_image_upload text,
    linkedin_video_url text,
    linkedin_docs text,
    twitter_image_url text,
    twitter_image_upload text,
    twitter_video_url text,
    facebook_content text,
    twitter_content text,
    insta_content text,
    linkedin_content text,
    api_group_ids text
);


ALTER TABLE public.template_posts OWNER TO postgres;

--
-- Name: template_posts_template_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.template_posts_template_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.template_posts_template_id_seq OWNER TO postgres;

--
-- Name: template_posts_template_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.template_posts_template_id_seq OWNED BY public.template_posts.template_id;


--
-- Name: template_template_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.template_template_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.template_template_id_seq OWNER TO postgres;

--
-- Name: template_template_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.template_template_id_seq OWNED BY public.template.template_id;


--
-- Name: api_cred parameter_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.api_cred ALTER COLUMN parameter_id SET DEFAULT nextval('public.api_cred_parameter_id_seq'::regclass);


--
-- Name: api_groups api_groups_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.api_groups ALTER COLUMN api_groups_id SET DEFAULT nextval('public.api_groups_api_groups_id_seq'::regclass);


--
-- Name: api_manage api_manage_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.api_manage ALTER COLUMN api_manage_id SET DEFAULT nextval('public.api_manage_api_manage_id_seq'::regclass);


--
-- Name: aus_users user_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.aus_users ALTER COLUMN user_id SET DEFAULT nextval('public.aus_users_user_id_seq'::regclass);


--
-- Name: client_data id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.client_data ALTER COLUMN id SET DEFAULT nextval('public.client_data_id_seq'::regclass);


--
-- Name: error_logs id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.error_logs ALTER COLUMN id SET DEFAULT nextval('public.error_logs_id_seq'::regclass);


--
-- Name: events id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.events ALTER COLUMN id SET DEFAULT nextval('public.events_id_seq'::regclass);


--
-- Name: logs id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.logs ALTER COLUMN id SET DEFAULT nextval('public.logs_id_seq'::regclass);


--
-- Name: news_items newsid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.news_items ALTER COLUMN newsid SET DEFAULT nextval('public.news_items_newsid_seq'::regclass);


--
-- Name: parameter paraid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.parameter ALTER COLUMN paraid SET DEFAULT nextval('public.parameter_paraid_seq'::regclass);


--
-- Name: posts postid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.posts ALTER COLUMN postid SET DEFAULT nextval('public.posts_postid_seq'::regclass);


--
-- Name: template template_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.template ALTER COLUMN template_id SET DEFAULT nextval('public.template_template_id_seq'::regclass);


--
-- Name: template_posts template_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.template_posts ALTER COLUMN template_id SET DEFAULT nextval('public.template_posts_template_id_seq'::regclass);


--
-- Data for Name: SequelizeMeta; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."SequelizeMeta" (name) FROM stdin;
20250218125522-create-users-table.js
users.js
aus_users.js
\.


--
-- Data for Name: api_cred; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.api_cred (parameter_id, parameter, param_value, related_id) FROM stdin;
2	instagram_access_token	gAAAAABoGgO_p8Pfdj_dkJ_EMT_4dyCUBOu3MTf3LH-9jZjDzwHapxVHHJ2Cl6c8Uozk6gL9GluDIbgb9zo8dKzYFVSoHpjiVYWQsjWFDyuDldjbCDH2ImQLVzgzJoH0AY8M4fuaQxVMEfJ5EovsSvvoGbWOBTcppxm8RRE1A1IimjApjBY_FJQ8Jhj2GE941iQhZhvSICB1moX-1K2h0_YTmbLXEQlxAl--4jMEY-pN37jVo6ImhHv6Udmhk4gd9Q3vja-zKtpgkKTIeoxUjsVBEnknnnwG2_LTAJ9xUgFB0R02pBhsztR3KpzgFTiMLgFJ29Hqus9e	\N
5	linkedin_access_token	gAAAAABn7Lj4oM43k5bYxlJQFDZau2PlMfOINofiBm-fBTBEb8kOWEeefyt9Y5JPltDV6QeoRK_b7Xj1TfARVX4HM7aEhXDQ6xf0-iKCbB0ZLquaHICvP4UkZDEhuG1JYSiPq5ibXfzx4WGbwqxpNBDtl7WdWPyynbC-k9gcP4dtq6hDLdOMca0QltVNZKS2aUQenZ9h6BJyMhjMi-Hhsbz-CZQgUtM56Lt2juwA-tpbzUxVY06k1E_zvF7ZSAK7-jmBLjatoTPu_gTyazTQfnOO9g3gW-dJYmUAIuOPWA6hETtb5qVqGESfLemt2bl7_6hl9yvh2qvRkTbOfIXF8vOkSEYcszk7j_3HtKr6lQuKwf_m5_w9BExh8LvFlzPYCH_66IQkXeQQrff--UczCRtyedxNyziNQ8CqvhuFAYB_h-ICsEpYRyVWgDzw44CGoZBac0yrtu-8rQtvR0xbSuTAGXOkGRDxcaE_nQUGE0dpOCFCQvW4gtMl6HRs1zX6A3Hj_mriNNSr_I2sjt3E7R0zBY0qOxiCeQ==	\N
10	openAI_access_token	gAAAAABn7Lj4Z-kUkeqb63PfT3AegPZlQQNMoCxldzVnV2VzVLU_u5qc42ccvN5RyE9UurDIE5VEJts1frUPKN1fHdf3o5c2DVA_MVMrBkMP-M0teyLRhTppM9YkN8JQpWNXY5cdh8xCIeEVvpOBqfuOsG5ED1lwxJHPk0pzXu0XN9k5cexq7Cl2Bigja-S-3Ny2HEUlQWVaAAJEMc1fvHUyOXCeCTn30Xn8jsuMdAzpdQsrSQIF-5Rm-luFLPuSTF7XKy6fnlS7vGq4Zab4PLrQDvsH4vxvSIZ_qbjVbn_LhPepzUkE1i0=	\N
11	aws_access_key_id	gAAAAABn7Lj4bL3cRv9Z2dlrl71giPq-uTlB-__lPSIVByX3xLF6rBDsOor_v57pkjMP5l7IfAETMP_WKAqV6A_MPsiwA7P2U9QZ2GNwcFUCSx5YWa5h5m0=	\N
13	aws_region	gAAAAABn7Lj4C8x42loIpjTkGz3jn6d7kN5IMplHAx5SzToBhwFONWXXEUa-KPTAmF7T2hEFIIWJFIHsw226LXp_kODbkGVdpw==	\N
15	access_token	gAAAAABn-MOeOEQCt9c7_6PYsgsF52x4w08AJu9IFFTkQ0VKPEgAqLsGZC2HmoPPL0xNvwq7rwtt5QqxbTSdzO5Xc4yj-0piUw==	\N
14	sender_email	gAAAAABn7Lj4_ESc76aWD7fqcA63qoAvaZE8rnL3aDKrjSPZb8XOkrXjJEngFgJdWCvU5uBAbj7uQPqKVmnObVYE3UfCPWkcC27akjEldlWhPfOzYQwnBSU=	\N
3	facebook_page_id	gAAAAABn-PoMYinIMHLblobz4N0P9Z1RtrZ9I1ys7GRNq3_LZ6_qOtuQ88hDKu_7m0Zno9ENVCNCFUHjJvcu2BPqjZ9tHqfXeQ==	\N
4	facebook_access_token	gAAAAABn-PoMAEeisj2Lx0xifgsRlF-1xhEsePuoQZMWlzVOo6S9LKS8bwTFmg4bgmFknaPqxWuVfqbpIRXBodIYGrym5VOLqAEj4Tu9pK7s7AS2V-DoTuvn8i9LfXXSN_iPtDTtcBBA-MG1iGLrq5H_wceDTCfeQXcooPtk-jtjeQmqfxYP_ch7zUqqr6wRGdTb00v3tWDZvss-VdZ-XrxbV5ArsHCfE3IDnTNJSFI9Pot7uHRPLvWK21o677ddXTfgRJ4d6tfX0LtmRB3NlEbwWebp4GLvDWjCCbpeEutw8yW85I7M1mfmOhwvx-CwYiqMZAXGufm5M6nlmFijx0GJl6ogHtzJMg==	\N
12	aws_secret_access_key	gAAAAABn7Lj4oPb_YeNVTdy-fNNDrfrJwvjEeEqqUWrpk5npARWELNGqU0UrBRsfSMCRuHq-oweXkon2Lw-ciy4xfBxzHzpaxwPQbqopZQP97Z4HVvwK93UMREjhcTkMHKaZpQbgW9t7	\N
7	twitter_customer_secret	gAAAAABoCc3-WRiMu6LYZHjhz9Z2DNLUIAADrh5rFaQEE_2EQnkgpuuDQLHQqG-PxGLzIcSKRAM4UpRoWteeG8IppEfYBwaUOh2Bn0IL0GObbMO_dEbjZ7ToprgNLQ-7ksKFXGq3KWnFKsRFxfpyits_RPVvQVKZIg==	\N
6	twitter_customer_key	gAAAAABoCc3-9ClBZJ4Af7K-muszZdCA2QZoe_ZogxMFF-KGESpXsNicukG-kI1RRuxWVmeL21LR75-hlgZNo4G0Y2lnuaBTJtgjrkWaycQtDCPAo6tV57k=	\N
8	twitter_access_token	gAAAAABoCc3_e7mPQDl62XgWjX4sfRIJpNeEUNSGS9Mjs8JhZMJUZM_gd-j-Tn6AYWPLCcIcZpS_9yOnIMXLd4yIbAFvGwMqnAgQKE03Aalpq0evCFyrcCGy9gtG2Lq1z8JJcQoqccS5z3V7vuWZfiLP1uoFoYeYYQ==	\N
9	twitter_access_secret	gAAAAABoCc3_vLue_0DPJwxtELYWBL7PlQMmG3zEJGe_GHUaoh-QcvTCwtrcntPuf7vRSqOJAYzeMdpWQzN_EAOPqaLvtaAv405Bs6vmuCZtomzejVN5SiRUtb69tFDFPBnh2Pbdb_dN	\N
1	instagram_page_id	gAAAAABoGgO_5NSJVQtW0Zg-oUIU1oGGfa3-4Jxg86udrwYZBuwP4G2Z9lNc4XqzP4ZW4zNAKHBJGQlkG1l2HFoa1peZ7saH6sTGYZnHkenTqw92NDFVtCk=	\N
\.


--
-- Data for Name: api_groups; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.api_groups (api_groups_id, group_name, api_manage_id, profile_link) FROM stdin;
1	Marketing Team	2,3,1	
2	Sales Team	1,3	
\.


--
-- Data for Name: api_manage; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.api_manage (api_manage_id, account_name, account_type, insagram_page_id, instagram_access_token, facebook_page_id, facebook_access_token, linkedin_page_id, linkedin_access_token, twitter_customer_key, twitter_customer_secret, twitter_access_token, twitter_access_secret, platform, account_link) FROM stdin;
3	manage@gmail.com	Profile	\N	\N	\N	\N	gAAAAABoIsVATUuFCojzJmLemSAR4yjSk66iPUazGbqbAfzfVsYqNCOYztMWvpl5vrV7K7TNXIZ6HJD-wTe1PVKohNsLjcIcIQ==	gAAAAABoIsVAl8KlAQpMhDd9heRFTcbSONbAOoBwXFRtiYK3T8ypl0ed7ZZkU_2jTCSVqaGcPW-rCOsUx_7wh8KPu6krYjNmAQ==	\N	\N	\N	\N	linkedin	www.linkedin.com/in/aryan-shetye-95080720a/
1	aryanshetye9168513411@gmail.com	Page	\N	\N	gAAAAABoIsaYET7Omgt43lHwtngthvoTqM-u1-gBenI-6ZW_dbR7dhoXo7wnuL07wJ-f9hIdVqTYnnSD-OkENzqsoGr7szOetA==	gAAAAABoIsaYSEd3iOTc5_c_U1vz8xb0xuzL1_G0A9Eyo7MGsTxrHqyRF0l2BELihIzgAbMv6ggPEAGWf4gsZJUsvA5fyLkmdA==	\N	\N	\N	\N	\N	\N	facebook	www.facebook.com/aryan.shetye.37/
2	aryanshetye9168513411@gmail.com	Profile	gAAAAABoIsT7f7j38OvRwjfMN_enHtr-eGCji2l70PrVmGh0AJ6T4p8LyUn_xfwGDY5oReBbMQOJpOlmHtLfB7UX9BNxhgM9iA==	gAAAAABoIsa2tcwNFxAYBtGiybq5NkzC77XjVrsaVwEWb61UZmrDHAa4Mh-rtLtXhz5jTps1gy7CKmyLi_v0iJjhoGwKzhbcDQ==	\N	\N	\N	\N	\N	\N	\N	\N	instagram	www.instagram.com/aryan_shetye/
\.


--
-- Data for Name: aus_users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.aus_users (user_id, email, name, role, user_type, accesses, password_hash, date_created, date_last_updated, manager_id, active, profile_img) FROM stdin;
26	guest@gmail.com	Guest Aryan	guest	guest	read	$2b$12$VxCO0T3f3f.tqb984Ue8geG3KMi0pCx4uyPz8Po3a1fK/6FOwWoa6	2025-03-27 09:18:32.235929	2025-03-27 09:18:32.235929	\N	\N	\N
25	user@gmail.com	User Aryan	user	user	read,write	$2b$12$yo5vzsy0VWcFZJP1TPY7duez9MSy21ohHaluExzxJzexcR7QE/XyC	2025-03-27 09:18:00.817209	2025-03-30 16:19:41.704602	\N	\N	\N
24	manage@gmail.com	Manager Aryan	manager	manager	read,write	$2b$12$tG1QygORhadlwnkhD44r5udqGJtCqbnLdT0Rp9UFz/8x2.i4DtYr6	2025-03-27 09:16:37.123379	2025-03-27 09:16:37.123379	\N	\N	\N
5	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	admin	read,write	$2b$12$DEtQcnkmJx4r63aUS.Lxfu3xWyGGeKLJ4OKjjFVdObaRIINygu2yG	2025-03-06 08:26:28.661731	2025-04-18 11:37:35.617907	\N	\N	\N
\.


--
-- Data for Name: client_data; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.client_data (id, data, added_date) FROM stdin;
\.


--
-- Data for Name: error_logs; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.error_logs (id, error_code, api_name, page_name, current_date_time, desc_apierror) FROM stdin;
1	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:26:41.329246	404 Not Found
2	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:26:45.561956	404 Not Found
3	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:26:48.834425	404 Not Found
4	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:26:54.415469	404 Not Found
5	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:26:55.595473	404 Not Found
6	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:27:06.354521	404 Not Found
7	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:27:08.965842	404 Not Found
8	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:27:21.400179	404 Not Found
9	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:27:24.730704	404 Not Found
10	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:27:26.532758	404 Not Found
11	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:27:29.958153	404 Not Found
12	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:27:35.162565	404 Not Found
13	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:27:37.82372	404 Not Found
14	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:27:47.658055	404 Not Found
15	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:28:00.849019	404 Not Found
16	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:28:03.208672	404 Not Found
17	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:28:05.56584	404 Not Found
18	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:28:07.749381	404 Not Found
19	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:28:24.376326	404 Not Found
20	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:28:24.930712	404 Not Found
21	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:28:32.406528	404 Not Found
22	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:29:13.81678	404 Not Found
23	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:29:17.837089	404 Not Found
24	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:29:18.479968	404 Not Found
25	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:29:21.81882	404 Not Found
26	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:29:22.315808	404 Not Found
27	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:29:23.192943	404 Not Found
28	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:29:58.259275	404 Not Found
29	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:30:54.539749	404 Not Found
30	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:30:59.87854	404 Not Found
31	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:31:38.790644	404 Not Found
32	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:31:44.5419	404 Not Found
33	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:32:34.929082	404 Not Found
34	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:32:45.008377	404 Not Found
35	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:33:03.882366	404 Not Found
36	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:34:35.949117	404 Not Found
37	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:35:09.206174	404 Not Found
38	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:35:27.522761	404 Not Found
39	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:35:28.499119	404 Not Found
40	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:36:13.512662	404 Not Found
41	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:36:24.53962	404 Not Found
42	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:36:32.578033	404 Not Found
43	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:36:37.054284	404 Not Found
44	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:37:19.288887	404 Not Found
45	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:37:25.550688	404 Not Found
46	404	/profile_img/A_Rhh4oW.jpeg	http://localhost:8000/profile_img/A_Rhh4oW.jpeg	2025-04-18 11:37:35.207606	404 Not Found
47	404	/favicon.ico	http://localhost:8000/favicon.ico	2025-04-18 11:39:08.855881	404 Not Found
48	404	/image_present_template	http://localhost:8000/image_present_template	2025-04-18 11:39:15.433598	404 Not Found
49	500	/post_now	http://localhost:8000/post_now	2025-04-18 16:35:10.35727	500 Internal Server Error
50	500	/post_now	http://localhost:8000/post_now	2025-04-18 16:35:20.680622	500 Internal Server Error
51	500	/post_now	http://localhost:8000/post_now	2025-04-18 16:35:30.886493	500 Internal Server Error
52	500	print_log	print_log	2025-04-24 11:07:55.329524	❌ All platforms failed: Post None marked as Posting Error.
53	500	/generate_post	http://localhost:8000/generate_post	2025-04-24 18:13:38.847106	500 Internal Server Error
54	500	print_log	https://f	2025-04-25 11:43:22.405108	⚠️ Error checking image URL f: Invalid URL 'f': No scheme supplied. Perhaps you meant https://f?
55	500	print_log	print_log	2025-04-25 11:43:22.877979	❌ Facebook error: Error validating access token: The user has not authorized application 489088937615954.
56	500	print_log	print_log	2025-04-25 11:43:22.881692	❌ Facebook post failed: Error validating access token: The user has not authorized application 489088937615954.
57	500	print_log	print_log	2025-04-25 11:43:22.883996	❌ Post 35 marked as Posting Error. All platforms failed: facebook
58	500	print_log	print_log	2025-04-25 12:08:21.952457	Error decrypting account_name: 500: Decryption failed:
59	500	print_log	print_log	2025-04-25 12:08:21.956021	Error decrypting account_name: 500: Decryption failed:
60	500	print_log	print_log	2025-04-25 12:08:21.957521	Error decrypting account_name: 500: Decryption failed:
61	500	print_log	print_log	2025-04-25 12:08:28.213701	Error decrypting account_name: 500: Decryption failed:
62	500	print_log	print_log	2025-04-25 12:08:28.215454	Error decrypting account_name: 500: Decryption failed:
63	500	print_log	print_log	2025-04-25 12:08:28.216401	Error decrypting account_name: 500: Decryption failed:
64	500	print_log	print_log	2025-05-02 09:20:52.18817	Error decrypting account_name: 500: Decryption failed:
65	500	print_log	print_log	2025-05-02 09:20:52.195023	Error decrypting account_name: 500: Decryption failed:
66	500	print_log	print_log	2025-05-02 09:20:52.195889	Error decrypting account_name: 500: Decryption failed:
67	500	/get_api_cred1	http://localhost:8000/get_api_cred1	2025-05-02 09:22:06.922023	500 Internal Server Error
68	500	/get_posts_post_status	http://localhost:8000/get_posts_post_status	2025-05-06 16:20:58.85935	500 Internal Server Error
69	500	/get_posts_post_status	http://localhost:8000/get_posts_post_status	2025-05-06 16:26:51.067434	500 Internal Server Error
70	500	/get_posts_post_status	http://localhost:8000/get_posts_post_status	2025-05-06 16:31:35.937724	500 Internal Server Error
71	500	/get_posts_post_status	http://localhost:8000/get_posts_post_status	2025-05-06 16:31:49.199023	500 Internal Server Error
72	500	/get_posts_post_status	http://localhost:8000/get_posts_post_status	2025-05-06 16:31:51.198521	500 Internal Server Error
73	500	/get_posts_post_status	http://localhost:8000/get_posts_post_status	2025-05-06 16:31:54.165146	500 Internal Server Error
74	500	/get_posts_post_status	http://localhost:8000/get_posts_post_status	2025-05-06 16:31:57.159862	500 Internal Server Error
75	500	/get_posts_post_status	http://localhost:8000/get_posts_post_status	2025-05-06 16:32:20.45028	500 Internal Server Error
76	500	/get_posts_post_status	http://localhost:8000/get_posts_post_status	2025-05-06 16:32:20.764135	500 Internal Server Error
77	458	print_log	print_log	2025-05-06 16:40:35.392636	{'error': {'message': 'Error validating access token: The user has not authorized application 489088937615954.', 'type': 'OAuthException', 'code': 190, 'error_subcode': 458, 'fbtrace_id': 'AZBFnkjvZrdX3cEqpUfPZgU'}}
78	500	print_log	print_log	2025-05-06 16:40:35.395915	❌ All platforms failed: Post None marked as Posting Error.
79	500	print_log	https://code4x.dev/wp-content/uploads/2025/01/from-onboarding-to-offboarding-streamlining-hire-process-678e0f9759903.webp,',	2025-05-06 16:40:35.402146	❌ Failed to post to FACEBOOK: (psycopg2.errors.UndefinedColumn) column "facebook_content" of relation "posts" does not exist\nLINE 1: ...age_url, twitter_image_upload, twitter_video_url, facebook_c...\n                                                             ^\n\n[SQL: INSERT INTO posts (post_schedule_date_time, post_posted_date_time, post_img_url, post_goal, posting_platform, tonality, target_audience, post_content, post_status, newsid, generated_hashtags, posted_by, schedule_by, post_title, post_source, post_instructions, time_zone, eventid, posted, chatgpt_model, image_url, facebook_image_url, facebook_image_upload, facebook_video_url, insta_image_url, insta_image_upload, insta_video_url, linkedin_image_url, linkedin_image_upload, linkedin_video_url, linkedin_docs, twitter_image_url, twitter_image_upload, twitter_video_url, facebook_content, twitter_content, insta_content, linkedin_content) VALUES (%(post_schedule_date_time)s, %(post_posted_date_time)s, %(post_img_url)s, %(post_goal
80	500	/post_now	http://localhost:8000/post_now	2025-05-06 16:40:35.404912	500 Internal Server Error
81	500	print_log	print_log	2025-05-06 16:43:51.761892	❌ Exception while uploading image to LinkedIn: 500: Image upload registration failed
82	500	print_log	print_log	2025-05-06 16:43:51.765811	❌ All platforms failed: Post None marked as Posting Error.
83	552	print_log	https://code4x.dev/wp-content/uploads/2025/01/from-onboarding-to-offboarding-streamlining-hire-process-678e0f9759903.webp,',	2025-05-06 16:43:51.769474	❌ Failed to post to LINKEDIN: (psycopg2.errors.UndefinedColumn) column "facebook_content" of relation "posts" does not exist\nLINE 1: ...age_url, twitter_image_upload, twitter_video_url, facebook_c...\n                                                             ^\n\n[SQL: INSERT INTO posts (post_schedule_date_time, post_posted_date_time, post_img_url, post_goal, posting_platform, tonality, target_audience, post_content, post_status, newsid, generated_hashtags, posted_by, schedule_by, post_title, post_source, post_instructions, time_zone, eventid, posted, chatgpt_model, image_url, facebook_image_url, facebook_image_upload, facebook_video_url, insta_image_url, insta_image_upload, insta_video_url, linkedin_image_url, linkedin_image_upload, linkedin_video_url, linkedin_docs, twitter_image_url, twitter_image_upload, twitter_video_url, facebook_content, twitter_content, insta_content, linkedin_content) VALUES (%(post_schedule_date_time)s, %(post_posted_date_time)s, %(post_img_url)s, %(post_goal
84	500	/post_now	http://localhost:8000/post_now	2025-05-06 16:43:51.772062	500 Internal Server Error
85	500	print_log	print_log	2025-05-06 16:47:11.252401	❌ Exception while uploading image to LinkedIn: 500: Image upload registration failed
86	500	print_log	print_log	2025-05-06 16:47:11.25615	❌ All platforms failed: Post None marked as Posting Error.
87	458	print_log	print_log	2025-05-06 16:53:07.230884	{'error': {'message': 'Error validating access token: The user has not authorized application 489088937615954.', 'type': 'OAuthException', 'code': 190, 'error_subcode': 458, 'fbtrace_id': 'AHBqHlWnhTKakJPr9Z8BbcL'}}
88	500	print_log	print_log	2025-05-06 16:53:07.235242	❌ Post 38 marked as Posting Error. All platforms failed: facebook
89	467	print_log	print_log	2025-05-06 16:55:18.479153	📤 Single Image Upload Result: {'error': {'message': 'Error validating access token: This may be because the user logged out or may be due to a system error.', 'type': 'OAuthException', 'code': 190, 'error_subcode': 467, 'fbtrace_id': 'A0uRjid2Qxkmd5OYIqFe5dH'}}
90	500	print_log	print_log	2025-05-06 16:55:18.482762	❌ Post 39 marked as Posting Error. All platforms failed: instagram
91	467	print_log	print_log	2025-05-06 16:57:01.539153	📤 Single Image Upload Result: {'error': {'message': 'Error validating access token: This may be because the user logged out or may be due to a system error.', 'type': 'OAuthException', 'code': 190, 'error_subcode': 467, 'fbtrace_id': 'A3JHqtjZr53y9SEiBp3Z-lz'}}
92	500	print_log	print_log	2025-05-06 16:57:01.54363	❌ Post 40 marked as Posting Error. All platforms failed: instagram
93	458	print_log	print_log	2025-05-06 16:57:25.866845	{'error': {'message': 'Error validating access token: The user has not authorized application 489088937615954.', 'type': 'OAuthException', 'code': 190, 'error_subcode': 458, 'fbtrace_id': 'ABnReBRXTzPFGiune_CYSRi'}}
94	500	print_log	print_log	2025-05-06 16:57:25.870994	❌ Post 41 marked as Posting Error. All platforms failed: facebook
95	500	print_log	print_log	2025-05-06 16:58:06.302783	❌ Exception while uploading image to LinkedIn: 500: Image upload registration failed
96	500	print_log	print_log	2025-05-06 16:58:06.306045	❌ Post 42 marked as Posting Error. All platforms failed: linkedin
100	404	/image_present_template	http://localhost:8000/image_present_template	2025-05-06 17:01:30.977263	404 Not Found
107	500	/update_template_post_by_id/9	http://localhost:8000/update_template_post_by_id/9	2025-05-06 17:01:48.497995	500 Internal Server Error
97	403	print_log	print_log	2025-05-06 16:58:52.947065	❌ Failed to post on LinkedIn: {'status': 403, 'serviceErrorCode': 100, 'code': 'ACCESS_DENIED', 'message': 'Field Value validation failed in REQUEST_BODY: Data Processing Exception while processing fields [/author]'}
98	403	print_log	print_log	2025-05-06 16:58:52.950433	❌ Linkedin post failed: {'status': 403, 'serviceErrorCode': 100, 'code': 'ACCESS_DENIED', 'message': 'Field Value validation failed in REQUEST_BODY: Data Processing Exception while processing fields [/author]'}
99	500	print_log	print_log	2025-05-06 16:58:52.952561	❌ Post 43 marked as Posting Error. All platforms failed: linkedin
101	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:01:32.623685	404 Not Found
104	500	/update_template_post_by_id/9	http://localhost:8000/update_template_post_by_id/9	2025-05-06 17:01:38.671375	500 Internal Server Error
105	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:01:42.629762	404 Not Found
102	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:01:34.245896	404 Not Found
103	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:01:36.446387	404 Not Found
106	500	/update_template_post_by_id/9	http://localhost:8000/update_template_post_by_id/9	2025-05-06 17:01:44.587863	500 Internal Server Error
108	404	/favicon.ico	http://localhost:8000/favicon.ico	2025-05-06 17:03:03.608103	404 Not Found
109	404	/image_present_template	http://localhost:8000/image_present_template	2025-05-06 17:03:27.229196	404 Not Found
110	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:29.381179	404 Not Found
111	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:29.694147	404 Not Found
112	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:29.893193	404 Not Found
113	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:30.095137	404 Not Found
114	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:30.328133	404 Not Found
115	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:30.542705	404 Not Found
116	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:30.773587	404 Not Found
117	500	/upload_template_img	http://localhost:8000/upload_template_img	2025-05-06 17:03:36.927667	500 Internal Server Error
118	500	/upload_template_img	http://localhost:8000/upload_template_img	2025-05-06 17:03:37.683998	500 Internal Server Error
119	500	/upload_template_img	http://localhost:8000/upload_template_img	2025-05-06 17:03:37.866365	500 Internal Server Error
120	500	/upload_template_img	http://localhost:8000/upload_template_img	2025-05-06 17:03:38.075662	500 Internal Server Error
121	500	/upload_template_img	http://localhost:8000/upload_template_img	2025-05-06 17:03:38.376415	500 Internal Server Error
122	500	/upload_template_img	http://localhost:8000/upload_template_img	2025-05-06 17:03:39.146291	500 Internal Server Error
123	500	/upload_template_img	http://localhost:8000/upload_template_img	2025-05-06 17:03:39.453418	500 Internal Server Error
124	500	/upload_template_img	http://localhost:8000/upload_template_img	2025-05-06 17:03:47.796609	500 Internal Server Error
125	404	/image_present_template	http://localhost:8000/image_present_template	2025-05-06 17:03:50.917294	404 Not Found
126	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:52.334072	404 Not Found
127	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:52.74175	404 Not Found
128	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:52.966293	404 Not Found
129	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:53.207718	404 Not Found
130	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:53.637451	404 Not Found
131	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:53.845147	404 Not Found
132	404	/delete_multi_posts	http://localhost:8000/delete_multi_posts	2025-05-06 17:03:58.006304	404 Not Found
133	500	/update_template_post_by_id/9	http://localhost:8000/update_template_post_by_id/9	2025-05-06 17:03:58.938549	500 Internal Server Error
134	500	/update_template_post_by_id/9	http://localhost:8000/update_template_post_by_id/9	2025-05-06 17:03:59.380553	500 Internal Server Error
135	404	/image_present_template	http://localhost:8000/image_present_template	2025-05-06 17:04:18.97359	404 Not Found
136	458	print_log	print_log	2025-05-06 18:10:08.06833	{'error': {'message': 'Error validating access token: The user has not authorized application 489088937615954.', 'type': 'OAuthException', 'code': 190, 'error_subcode': 458, 'fbtrace_id': 'AcsRgjjrgyQW8Bz0aA0A8X8'}}
137	500	print_log	print_log	2025-05-06 18:10:08.072782	❌ Post 45 marked as Posting Error. All platforms failed: facebook
138	500	/generate_post	http://localhost:8000/generate_post	2025-05-06 18:14:11.499576	500 Internal Server Error
139	500	/generate_post	http://localhost:8000/generate_post	2025-05-06 18:14:13.017071	500 Internal Server Error
140	500	/generate_post	http://localhost:8000/generate_post	2025-05-06 18:14:13.48843	500 Internal Server Error
141	500	/generate_post	http://localhost:8000/generate_post	2025-05-06 18:14:13.920559	500 Internal Server Error
142	500	/generate_post	http://localhost:8000/generate_post	2025-05-06 18:14:14.289534	500 Internal Server Error
143	500	/generate_post	http://localhost:8000/generate_post	2025-05-06 18:14:15.534746	500 Internal Server Error
144	500	/generate_post	http://localhost:8000/generate_post	2025-05-06 18:14:15.967607	500 Internal Server Error
145	500	/generate_post	http://localhost:8000/generate_post	2025-05-06 18:14:16.34434	500 Internal Server Error
146	500	/generate_post	http://localhost:8000/generate_post	2025-05-06 18:14:28.568279	500 Internal Server Error
147	500	/generate_post	http://localhost:8000/generate_post	2025-05-06 18:19:14.353877	500 Internal Server Error
148	500	/generate_post	http://localhost:8000/generate_post	2025-05-06 18:19:23.721592	500 Internal Server Error
149	422	/upload_img	http://localhost:8000/upload_img	2025-05-13 09:27:33.037978	422 Unprocessable Entity
150	500	/add_api_manage	http://localhost:8000/add_api_manage	2025-05-13 09:32:11.307792	500 Internal Server Error
151	500	/add_api_manage	http://localhost:8000/add_api_manage	2025-05-13 09:32:19.108839	500 Internal Server Error
152	500	/add_api_manage	http://localhost:8000/add_api_manage	2025-05-13 09:32:22.774941	500 Internal Server Error
153	500	/add_api_manage	http://localhost:8000/add_api_manage	2025-05-13 09:32:33.148651	500 Internal Server Error
154	500	/add_api_manage	http://localhost:8000/add_api_manage	2025-05-13 09:33:05.054236	500 Internal Server Error
155	500	/add_api_manage	http://localhost:8000/add_api_manage	2025-05-13 09:33:08.669395	500 Internal Server Error
156	500	/add_api_manage	http://localhost:8000/add_api_manage	2025-05-13 09:33:20.125887	500 Internal Server Error
\.


--
-- Data for Name: events; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.events (id, title, description, date, post_generated) FROM stdin;
16	Mahavir Jayanti	Mahavir Jayanti wishes	2025-04-10	\N
17	Good Friday	Good Friday wishes	2025-04-18	\N
18	Easter Day 	Easter Day wishes	2025-04-20	\N
\.


--
-- Data for Name: logs; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.logs (id, date, log_details, post_id, event_id, user_id, user_email, user_name, user_role, user_action, current_userid, para_id, template_id, template_posts_id, api_cred) FROM stdin;
1	2025-03-13 06:29:42.63976	John Doe has added new user Aryan.	\N	\N	21	john.doe@example.com	John Doe	Admin	New user added	1	\N	\N	\N	\N
2	2025-03-14 08:46:08.716227	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
3	2025-03-17 11:22:52.695029	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
4	2025-03-17 12:13:35.363463	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
5	2025-03-17 06:44:03.567815	User Aryan Shetye deleted user John Doe (ID: 1).	\N	\N	1	aryan@gmail.com	Aryan Shetye	Admin	User deleted	5	\N	\N	\N	\N
6	2025-03-17 06:47:34.268554	User Aryan Shetye deleted user John Doe (ID: 1).	\N	\N	1	aryan@gmail.com	Aryan Shetye	Admin	User deleted	5	\N	\N	\N	\N
7	2025-03-17 12:20:21.070925	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
8	2025-03-17 06:50:28.285462	User Aryan Shetye deleted user Aryan (ID: 21).	\N	\N	21	aryan@gmail.com	Aryan Shetye	Admin	User deleted	5	\N	\N	\N	\N
9	2025-03-17 06:51:01.837381	User Aryan Shetye deleted user Admin (ID: 4).	\N	\N	4	aryan@gmail.com	Aryan Shetye	Admin	User deleted	5	\N	\N	\N	\N
10	2025-03-18 09:17:30.810869	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
11	2025-03-18 03:52:44.792948	Aryan Shetye uploaded a new profile image.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Profile Img Uploaded	5	\N	\N	\N	\N
12	2025-03-18 09:25:22.121832	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
13	2025-03-18 09:32:14.188147	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
14	2025-03-18 09:39:38.401323	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
15	2025-03-18 09:41:28.113981	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
16	2025-03-18 16:44:37.944418	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
17	2025-03-18 11:14:44.979466	User Aryan Shetye deleted user John Doe (ID: 1).	\N	\N	1	aryan@gmail.com	Aryan Shetye	Admin	User deleted	5	\N	\N	\N	\N
18	2025-03-18 11:15:10.764296	Aryan Shetye has added new user Aryan Rajendra Shetye.	\N	\N	22	aryan@gmail.com	Aryan Shetye	Admin	New user added	5	\N	\N	\N	\N
19	2025-03-18 11:18:53.361909	John Doe reset the password for Aryan Rajendra Shetye.	\N	\N	22	john.doe@example.com	John Doe	Admin	Password Reset by Admin	1	\N	\N	\N	\N
20	2025-03-18 11:19:54.321779	User Aryan Shetye deleted user Aryan Rajendra Shetye (ID: 22).	\N	\N	22	aryan@gmail.com	Aryan Shetye	Admin	User deleted	5	\N	\N	\N	\N
21	2025-03-18 11:20:07.354342	Aryan Shetye deleted post News Article.	10	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Post deleted	5	\N	\N	\N	\N
22	2025-03-18 11:20:34.497191	Aryan Shetye has updated post 'News Article'.	9	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Post Updated	5	\N	\N	\N	\N
23	2025-03-18 16:52:00.250053	Aryan Shetye uploaded a new profile image.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Profile Img Uploaded	5	\N	\N	\N	\N
24	2025-03-18 11:22:00.275875	Aryan Shetye has updated user Aryan Shetye.	\N	\N	5	aryan@gmail.com	Aryan Shetye	Admin	aus_users updated	5	\N	\N	\N	\N
25	2025-03-18 11:22:40.567769	Aryan Shetye has added a new event 'Gudi Padwa'.	\N	11	\N	aryan@gmail.com	Aryan Shetye	Admin	Event Added	5	\N	\N	\N	\N
26	2025-03-18 11:22:43.65951	Aryan Shetye has updated an event 'Gudi Padwa'.	\N	11	\N	aryan@gmail.com	Aryan Shetye	Admin	Event Updated	5	\N	\N	\N	\N
27	2025-03-18 11:23:00.2029	Aryan Shetye has added a new parameter audience.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter Added	5	44	\N	\N	\N
28	2025-03-18 11:23:03.718237	Aryan Shetye deleted the parameter 'audience'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter deleted	5	44	\N	\N	\N
29	2025-03-18 11:23:06.899305	Aryan Shetye has added a new parameter audience.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter Added	5	45	\N	\N	\N
30	2025-03-18 11:23:12.723286	Aryan Shetye has added a new parameter goal.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter Added	5	46	\N	\N	\N
31	2025-03-18 11:23:16.303727	Aryan Shetye deleted the parameter 'goal'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter deleted	5	46	\N	\N	\N
32	2025-03-18 11:23:28.370156	User Aryan Shetye added a new parameter 'auto_select_22_0'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	47	\N	\N	\N
33	2025-03-18 11:25:48.081049	User Aryan Shetye updated parameter 'auto_select_22_0'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter updated	5	47	\N	\N	\N
34	2025-03-18 11:26:11.707848	User Aryan Shetye added a new parameter 'auto_select_22_2'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	48	\N	\N	\N
35	2025-03-18 11:26:15.139984	User Aryan Shetye added a new parameter 'auto_select_22_1'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	49	\N	\N	\N
36	2025-03-18 11:26:36.828411	User Aryan Shetye added a new parameter 'auto_select_22_5'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	50	\N	\N	\N
37	2025-03-18 11:27:09.456543	User Aryan Shetye added a new parameter 'auto_select_23_0'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	51	\N	\N	\N
38	2025-03-18 11:27:15.116125	User Aryan Shetye added a new parameter 'auto_select_23_1'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	52	\N	\N	\N
39	2025-03-18 11:27:22.519458	User Aryan Shetye updated parameter 'auto_select_23_1'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter updated	5	52	\N	\N	\N
40	2025-03-18 11:27:37.43523	User Aryan Shetye added a new parameter 'auto_select_23_2'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	53	\N	\N	\N
41	2025-03-18 11:27:46.649919	User Aryan Shetye added a new parameter 'auto_select_23_5'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	54	\N	\N	\N
42	2025-03-18 11:27:55.338625	User Aryan Shetye added a new parameter 'auto_select_24_2'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	55	\N	\N	\N
43	2025-03-18 11:28:01.893408	User Aryan Shetye added a new parameter 'auto_select_24_1'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	56	\N	\N	\N
44	2025-03-18 11:28:16.179124	User Aryan Shetye added a new parameter 'auto_select_24_0'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	57	\N	\N	\N
45	2025-03-18 11:28:25.212198	User Aryan Shetye added a new parameter 'auto_select_24_5'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	58	\N	\N	\N
46	2025-03-18 11:28:39.50124	User Aryan Shetye added a new parameter 'auto_select_25_1'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	59	\N	\N	\N
47	2025-03-18 11:28:42.586345	User Aryan Shetye added a new parameter 'auto_select_25_2'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	60	\N	\N	\N
48	2025-03-18 11:28:58.355933	User Aryan Shetye added a new parameter 'auto_select_25_5'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	61	\N	\N	\N
49	2025-03-18 11:29:02.083424	User Aryan Shetye added a new parameter 'auto_select_25_0'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	62	\N	\N	\N
50	2025-03-18 11:29:11.667018	User Aryan Shetye added a new parameter 'auto_select_26_1'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	63	\N	\N	\N
51	2025-03-18 11:29:18.226789	User Aryan Shetye added a new parameter 'auto_select_26_2'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	64	\N	\N	\N
52	2025-03-18 11:29:40.533288	User Aryan Shetye added a new parameter 'auto_select_26_5'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	65	\N	\N	\N
53	2025-03-18 11:29:51.950665	User Aryan Shetye added a new parameter 'auto_select_26_0'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	66	\N	\N	\N
54	2025-03-18 11:30:01.753987	User Aryan Shetye added a new parameter 'auto_select_27_1'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	67	\N	\N	\N
55	2025-03-18 11:30:05.555954	User Aryan Shetye added a new parameter 'auto_select_27_2'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	68	\N	\N	\N
56	2025-03-18 11:30:16.352548	User Aryan Shetye added a new parameter 'auto_select_27_0'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	69	\N	\N	\N
57	2025-03-18 11:30:35.645439	User Aryan Shetye added a new parameter 'auto_select_27_5'.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Parameter added	5	70	\N	\N	\N
58	2025-03-18 11:30:43.14664	Aryan Shetye has updated an event 'Gudi Padwa'.	\N	11	\N	aryan@gmail.com	Aryan Shetye	Admin	Event Updated	5	\N	\N	\N	\N
59	2025-03-18 17:02:31.461046	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
60	2025-03-18 17:02:34.995146	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
61	2025-03-18 11:42:25.70707	Aryan Shetye has deleted their profile image.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Profile Image Deleted	5	\N	\N	\N	\N
62	2025-03-18 17:12:32.410415	Aryan Shetye uploaded a new profile image.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Profile Img Uploaded	5	\N	\N	\N	\N
63	2025-03-18 11:42:32.424183	Aryan Shetye has updated user Aryan Shetye.	\N	\N	5	aryan@gmail.com	Aryan Shetye	Admin	aus_users updated	5	\N	\N	\N	\N
64	2025-03-18 17:14:26.769485	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
65	2025-03-18 17:14:36.596226	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
66	2025-03-18 17:14:49.188323	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
67	2025-03-18 17:15:11.900723	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
68	2025-03-18 17:16:14.762568	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
69	2025-03-18 19:00:47.513978	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
70	2025-03-18 19:01:11.664003	User Aryan Shetye has changed their password.	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	Password Changed	5	\N	\N	\N	\N
71	2025-03-18 19:01:18.002573	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
72	2025-03-18 13:31:23.955099	Aryan Shetye has updated an event 'Holi '.	\N	5	\N	aryan@gmail.com	Aryan Shetye	Admin	Event Updated	5	\N	\N	\N	\N
73	2025-03-18 19:03:14.493518	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
74	2025-03-18 13:48:40.547446	Aryan Shetye has updated an event 'Holi '.	\N	5	\N	aryan@gmail.com	Aryan Shetye	Admin	Event Updated	5	\N	\N	\N	\N
75	2025-03-18 13:57:54.903617	Aryan Shetye has updated an event 'Holi '.	\N	5	\N	aryan@gmail.com	Aryan Shetye	Admin	Event Updated	5	\N	\N	\N	\N
76	2025-03-19 09:48:11.232727	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	Admin	User Logged In	5	\N	\N	\N	\N
77	2025-03-19 04:19:30.120528	Aryan Shetye has updated user Aryan Shetye.	\N	\N	5	aryan@gmail.com	Aryan Shetye	admin	aus_users updated	5	\N	\N	\N	\N
78	2025-03-20 10:09:57.975484	Aryan Shetye has logged in	\N	\N	\N	aryan@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
79	2025-03-20 04:41:00.96996	Aryan Shetye has updated user Aryan Shetye.	\N	\N	5	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	aus_users updated	5	\N	\N	\N	\N
80	2025-03-20 10:11:11.007273	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
81	2025-03-20 04:41:23.835875	Aryan Shetye reset the password for Aryan Shetye.	\N	\N	5	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Password Reset by Admin	5	\N	\N	\N	\N
82	2025-03-20 10:11:49.493368	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
83	2025-03-20 04:42:23.935927	Aryan Shetye has added new user Aryan Shetye Candi.	\N	\N	23	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	New user added	5	\N	\N	\N	\N
84	2025-03-20 04:42:30.244785	User Aryan Shetye deleted user Aryan Shetye Candi (ID: 23).	\N	\N	23	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
85	2025-03-20 04:43:28.453304	Aryan Shetye deleted the event 'Gudi Padwa'.	\N	11	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event deleted	5	\N	\N	\N	\N
86	2025-03-20 04:43:43.013213	Aryan Shetye has added a new event 'Gudi Padwa'.	\N	12	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Added	5	\N	\N	\N	\N
87	2025-03-20 10:19:49.025933	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
88	2025-03-20 04:52:35.29044	Aryan Shetye has added a new post 'Post Test'.	12	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
89	2025-03-20 05:01:01.029562	Aryan Shetye has added a new parameter source.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	71	\N	\N	\N
90	2025-03-20 05:01:07.581259	User Aryan Shetye added a new parameter 'auto_select_71_0'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter added	5	72	\N	\N	\N
91	2025-03-20 05:02:15.241714	Aryan Shetye deleted the parameter 'source'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	71	\N	\N	\N
92	2025-03-20 05:13:36.337628	Aryan Shetye has updated an event 'Gudi Padwa'.	\N	12	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
93	2025-03-20 05:13:44.515372	Aryan Shetye has updated an event 'Gudi Padwa'.	\N	12	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
94	2025-03-20 11:52:34.549154	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
95	2025-03-20 11:56:50.744498	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
96	2025-03-20 12:03:33.940564	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
97	2025-03-20 12:04:20.07413	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
98	2025-03-20 12:30:31.758395	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
99	2025-03-20 07:00:46.452126	Aryan Shetye has updated post 'Linkedin Post'.	7	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
100	2025-03-20 07:02:34.261388	Aryan Shetye has updated post 'Holi'.	11	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
101	2025-03-20 07:04:44.024035	Aryan Shetye has added a new post 'Holi'.	13	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
102	2025-03-20 07:05:58.108387	Aryan Shetye has added a new post 'Holi'.	14	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
103	2025-03-20 07:06:56.118434	Aryan Shetye deleted post Holi.	13	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
104	2025-03-20 07:06:59.876597	Aryan Shetye deleted post Holi.	14	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
105	2025-03-20 14:57:38.116318	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
106	2025-03-20 09:28:03.629126	Aryan Shetye has added a new template 'Template 1'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Added	5	\N	1	\N	\N
107	2025-03-20 09:28:50.261018	Aryan Shetye has updated post 'Instagram Post '.	8	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
108	2025-03-20 09:28:55.294571	Aryan Shetye has updated post 'Post Test'.	12	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
109	2025-03-20 09:29:00.543418	Aryan Shetye has updated post 'Linkedin Post'.	7	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
110	2025-03-20 09:29:06.366141	Aryan Shetye has updated post 'Holi'.	11	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
111	2025-03-20 09:29:11.642938	Aryan Shetye has updated post 'Linkedin Post'.	7	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
112	2025-03-20 09:29:16.003949	Aryan Shetye has updated post 'News Article'.	9	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
113	2025-03-20 09:29:37.032267	Aryan Shetye has updated post 'News Article'.	9	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
114	2025-03-20 09:29:54.741979	Aryan Shetye has updated post 'Instagram Post '.	8	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
115	2025-03-20 09:29:59.949517	Aryan Shetye has updated post 'Post Test'.	12	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
116	2025-03-20 09:30:04.397324	Aryan Shetye has updated post 'Holi'.	11	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
117	2025-03-20 09:30:08.972476	Aryan Shetye has updated post 'Linkedin Post'.	7	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
118	2025-03-20 09:30:12.963194	Aryan Shetye has updated post 'News Article'.	9	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
119	2025-03-20 09:30:39.273464	Aryan Shetye has updated an event 'Gudi Padwa'.	\N	12	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
120	2025-03-20 15:01:31.528897	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
121	2025-03-20 09:32:36.874593	John Doe reset the password for John Doe.	\N	\N	1	john.doe@example.com	John Doe	Admin	Password Reset by Admin	1	\N	\N	\N	\N
122	2025-03-20 15:03:08.419856	John Doe has logged in	\N	\N	\N	john.doe@example.com	John Doe	Admin	User Logged In	1	\N	\N	\N	\N
123	2025-03-20 09:33:24.933553	John Doe has updated an event 'Gudi Padwa'.	\N	12	\N	john.doe@example.com	John Doe	Admin	Event Updated	1	\N	\N	\N	\N
124	2025-03-20 09:34:37.309568	John Doe has added a new post 'Gudi Padwa'.	15	\N	\N	john.doe@example.com	John Doe	Admin	Post Added	1	\N	\N	\N	\N
125	2025-03-20 15:04:44.542574	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
126	2025-03-20 15:05:04.984993	John Doe has logged in	\N	\N	\N	john.doe@example.com	John Doe	Admin	User Logged In	1	\N	\N	\N	\N
127	2025-03-20 09:35:52.08768	John Doe has added a new post 'New Designated Area Migration Agreement for Northern Territory'.	16	\N	\N	john.doe@example.com	John Doe	Admin	Post Added	1	\N	\N	\N	\N
128	2025-03-20 15:06:01.325151	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
129	2025-03-20 15:07:44.599537	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
130	2025-03-20 09:38:12.396378	Aryan Shetye has added a new event 'Event'.	\N	13	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Added	5	\N	\N	\N	\N
131	2025-03-20 15:18:46.488035	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
132	2025-03-20 09:50:15.058904	Aryan Shetye has updated user Aryan Shetye.	\N	\N	5	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	aus_users updated	5	\N	\N	\N	\N
133	2025-03-20 15:55:42.514188	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
134	2025-03-21 10:37:30.248891	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
135	2025-03-21 05:51:28.985564	Aryan Shetye has updated the template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Updated	5	\N	1	\N	\N
136	2025-03-21 06:06:15.811343	Aryan Shetye has updated the template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Updated	5	\N	1	\N	\N
137	2025-03-21 06:17:34.929027	Aryan Shetye has updated the template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Updated	5	\N	1	\N	\N
138	2025-03-21 06:23:01.859005	Aryan Shetye has updated the template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Updated	5	\N	1	\N	\N
139	2025-03-21 06:23:02.005374	Aryan Shetye has updated the template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Updated	5	\N	1	\N	\N
140	2025-03-21 15:54:32.347365	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
141	2025-03-21 10:39:15.496084	Aryan Shetye has updated the template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Updated	5	\N	1	\N	\N
142	2025-03-22 03:22:54.933271	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
143	2025-03-26 10:25:33.132969	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
144	2025-03-26 10:25:33.398741	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
145	2025-03-27 03:44:32.1844	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
146	2025-03-27 03:46:37.350378	Aryan Shetye has added new user Manager Aryan.	\N	\N	24	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	New user added	5	\N	\N	\N	\N
147	2025-03-27 03:47:18.461875	Manager Aryan has logged in	\N	\N	\N	manage@gmail.com	Manager Aryan	manager	User Logged In	24	\N	\N	\N	\N
148	2025-03-27 03:48:01.039038	Aryan Shetye has added new user User Aryan.	\N	\N	25	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	New user added	5	\N	\N	\N	\N
149	2025-03-27 03:48:12.057917	User Aryan has logged in	\N	\N	\N	user@gmail.com	User Aryan	user	User Logged In	25	\N	\N	\N	\N
150	2025-03-27 03:48:32.452784	Aryan Shetye has added new user Guest Aryan.	\N	\N	26	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	New user added	5	\N	\N	\N	\N
151	2025-03-27 03:48:45.63451	Guest Aryan has logged in	\N	\N	\N	guest@gmail.com	Guest Aryan	guest	User Logged In	26	\N	\N	\N	\N
152	2025-03-27 03:50:24.029351	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
153	2025-03-27 03:51:16.472253	Aryan Shetye has added a new parameter goal.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	73	\N	\N	\N
154	2025-03-27 04:05:10.708641	Manager Aryan has logged in	\N	\N	\N	manage@gmail.com	Manager Aryan	manager	User Logged In	24	\N	\N	\N	\N
155	2025-03-28 03:48:19.866521	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
156	2025-03-28 03:49:02.498064	Aryan Shetye has updated the template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Updated	5	\N	1	\N	\N
157	2025-03-28 03:50:14.09492	Aryan Shetye has updated the template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Updated	5	\N	1	\N	\N
158	2025-03-28 03:51:30.203231	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
159	2025-03-29 04:02:22.568695	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
160	2025-03-29 06:47:45.243669	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
161	2025-03-30 10:48:28.120401	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
162	2025-03-30 10:48:31.539208	Manager Aryan has logged in	\N	\N	\N	manage@gmail.com	Manager Aryan	manager	User Logged In	24	\N	\N	\N	\N
163	2025-03-30 10:48:50.738761	Guest Aryan has logged in	\N	\N	\N	guest@gmail.com	Guest Aryan	guest	User Logged In	26	\N	\N	\N	\N
164	2025-03-30 10:49:41.932982	Aryan Shetye reset the password for User Aryan.	\N	\N	25	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Password Reset by Admin	5	\N	\N	\N	\N
165	2025-03-30 10:50:10.280265	User Aryan has logged in	\N	\N	\N	user@gmail.com	User Aryan	user	User Logged In	25	\N	\N	\N	\N
166	2025-03-30 10:58:18.89672	Aryan Shetye has added a new template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Added	5	\N	2	\N	\N
167	2025-03-30 10:58:26.549781	Aryan Shetye deleted the template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Deleted	5	\N	1	\N	\N
168	2025-03-30 11:01:29.633761	Aryan Shetye has updated the template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Updated	5	\N	2	\N	\N
169	2025-03-31 03:41:15.669851	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
170	2025-03-31 03:41:31.653269	Manager Aryan has logged in	\N	\N	\N	manage@gmail.com	Manager Aryan	manager	User Logged In	24	\N	\N	\N	\N
171	2025-03-31 03:41:45.794513	User Aryan has logged in	\N	\N	\N	user@gmail.com	User Aryan	user	User Logged In	25	\N	\N	\N	\N
172	2025-03-31 03:41:55.64188	Guest Aryan has logged in	\N	\N	\N	guest@gmail.com	Guest Aryan	guest	User Logged In	26	\N	\N	\N	\N
173	2025-03-31 03:41:55.871515	Guest Aryan has logged in	\N	\N	\N	guest@gmail.com	Guest Aryan	guest	User Logged In	26	\N	\N	\N	\N
174	2025-04-01 05:55:17.549674	Guest Aryan has logged in	\N	\N	\N	guest@gmail.com	Guest Aryan	guest	User Logged In	26	\N	\N	\N	\N
175	2025-04-01 05:55:26.908835	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
176	2025-04-01 16:17:48.898664	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
177	2025-04-01 16:23:04.832053	Aryan Shetye has added a new parameter chatGpt.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	575	\N	\N	\N
178	2025-04-01 16:23:12.805235	Aryan Shetye deleted the parameter 'chatGpt'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	575	\N	\N	\N
179	2025-04-02 03:39:26.51077	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
180	2025-04-02 03:39:47.519207	Aryan Shetye deleted post Instagram Post .	8	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
181	2025-04-02 03:39:51.109501	Aryan Shetye deleted post Gudi Padwa.	15	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
182	2025-04-02 03:39:54.771796	Aryan Shetye deleted post Post Test.	12	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
183	2025-04-02 03:39:58.11675	Aryan Shetye deleted post New Designated Area Migration Agreement for Northern Territory.	16	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
184	2025-04-02 03:40:01.284177	Aryan Shetye deleted post Holi.	11	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
185	2025-04-02 03:40:04.368423	Aryan Shetye deleted post Linkedin Post.	7	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
186	2025-04-02 03:40:07.652363	Aryan Shetye deleted post News Article.	9	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
187	2025-04-02 03:40:21.924486	Aryan Shetye deleted the template post 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Deleted	5	\N	\N	1	\N
188	2025-04-02 03:45:35.957702	Aryan Shetye has added a new event 'Mahavir Jayanti'.	\N	14	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Added	5	\N	\N	\N	\N
189	2025-04-02 03:46:07.803725	Aryan Shetye has added a new event 'Good Friday'.	\N	15	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Added	5	\N	\N	\N	\N
190	2025-04-02 03:47:08.118786	Aryan Shetye has updated user Jane Smith.	\N	\N	2	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	aus_users updated	5	\N	\N	\N	\N
191	2025-04-02 03:47:34.655362	Aryan Shetye has updated user John Doe.	\N	\N	1	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	aus_users updated	5	\N	\N	\N	\N
192	2025-04-02 03:47:47.659882	Aryan Shetye has updated user Michael Johnson.	\N	\N	3	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	aus_users updated	5	\N	\N	\N	\N
193	2025-04-02 03:48:03.931647	Aryan Shetye reset the password for Aryan Shetye.	\N	\N	5	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Password Reset by Admin	5	\N	\N	\N	\N
194	2025-04-02 03:48:35.270622	Manager Aryan has logged in	\N	\N	\N	manage@gmail.com	Manager Aryan	manager	User Logged In	24	\N	\N	\N	\N
195	2025-04-02 03:49:48.519193	Manager Aryan has updated an event 'Rama Navami'.	\N	6	\N	manage@gmail.com	Manager Aryan	manager	Event Updated	24	\N	\N	\N	\N
196	2025-04-02 03:54:36.665745	Aryan Shetye reset the password for Aryan Shetye.	\N	\N	5	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Password Reset by Admin	5	\N	\N	\N	\N
197	2025-04-02 03:54:46.005445	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
198	2025-04-02 04:03:05.461194	Aryan Shetye deleted the parameter 'chatGpt'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	574	\N	\N	\N
199	2025-04-02 04:03:08.174225	Aryan Shetye has added a new parameter chatGpt.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	576	\N	\N	\N
200	2025-04-02 04:03:41.323109	Aryan Shetye deleted the parameter 'goal'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	73	\N	\N	\N
201	2025-04-02 04:15:55.606554	Aryan Shetye has updated an event 'Rama Navami'.	\N	6	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
202	2025-04-02 04:17:09.616571	Aryan Shetye has added a new parameter source.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	577	\N	\N	\N
207	2025-04-02 04:17:28.608452	Aryan Shetye has added a new parameter source.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	582	\N	\N	\N
212	2025-04-02 04:17:52.761984	Aryan Shetye deleted the parameter 'source'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	581	\N	\N	\N
221	2025-04-02 04:50:47.411107	User Aryan has logged in	\N	\N	\N	user@gmail.com	User Aryan	user	User Logged In	25	\N	\N	\N	\N
222	2025-04-02 04:52:01.00972	User Aryan has added a new post 'Annual indexation of skilled visa income thresholds from 1 July 2025'.	21	\N	\N	user@gmail.com	User Aryan	user	Post Added	25	\N	\N	\N	\N
203	2025-04-02 04:17:12.135213	Aryan Shetye has added a new parameter source.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	578	\N	\N	\N
204	2025-04-02 04:17:15.313504	Aryan Shetye has added a new parameter source.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	579	\N	\N	\N
208	2025-04-02 04:17:42.46884	Aryan Shetye deleted the parameter 'source'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	577	\N	\N	\N
209	2025-04-02 04:17:44.571915	Aryan Shetye deleted the parameter 'source'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	578	\N	\N	\N
213	2025-04-02 04:17:55.228206	Aryan Shetye deleted the parameter 'source'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	582	\N	\N	\N
214	2025-04-02 04:18:18.469602	Aryan Shetye has updated an event 'Rama Navami'.	\N	6	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
217	2025-04-02 04:29:46.535169	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
218	2025-04-02 04:39:05.320226	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
219	2025-04-02 04:47:26.421061	Aryan Shetye has added a new post 'Welcoming Australia’s newest citizens'.	19	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
220	2025-04-02 04:49:06.792918	Aryan Shetye has added a new post 'Victory'.	20	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
223	2025-04-02 04:54:07.619418	User Aryan has updated post 'Victory'.	20	\N	\N	user@gmail.com	User Aryan	user	Post Updated	25	\N	\N	\N	\N
226	2025-04-02 05:12:02.192098	Aryan Shetye deleted the template post 'Monthly/ Weekly Visa grants'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Deleted	5	\N	\N	3	\N
227	2025-04-02 05:14:09.499843	Aryan Shetye has added a new template 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Added	5	\N	4	\N	\N
205	2025-04-02 04:17:18.393775	Aryan Shetye has added a new parameter source.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	580	\N	\N	\N
210	2025-04-02 04:17:47.08742	Aryan Shetye deleted the parameter 'source'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	579	\N	\N	\N
215	2025-04-02 04:19:56.993832	Aryan Shetye has added a new post 'Rama Navami'.	17	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
216	2025-04-02 04:21:59.503924	Aryan Shetye has added a new post 'New Designated Area Migration Agreement for Northern Territory'.	18	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
224	2025-04-02 04:54:19.169916	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
225	2025-04-02 05:02:31.305102	Aryan Shetye has added a new template 'Monthly/ Weekly Visa grants'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Added	5	\N	3	\N	\N
206	2025-04-02 04:17:26.000163	Aryan Shetye has added a new parameter source.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	581	\N	\N	\N
211	2025-04-02 04:17:50.530696	Aryan Shetye deleted the parameter 'source'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	580	\N	\N	\N
228	2025-04-02 05:50:53.842014	Aryan Shetye has added a new post 'New Designated Area Migration Agreement for Northern Territory'.	22	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
229	2025-04-02 05:51:23.900147	Aryan Shetye has updated post 'New Designated Area Migration Agreement for Northern Territory'.	22	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
230	2025-04-02 05:52:35.59328	Aryan Shetye has updated post 'New Designated Area Migration Agreement for Northern Territory'.	22	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
231	2025-04-02 05:54:14.866423	Aryan Shetye has updated post 'New Designated Area Migration Agreement for Northern Territory'.	22	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
232	2025-04-02 05:55:18.830408	Aryan Shetye has updated an event 'Good Friday'.	\N	15	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
233	2025-04-02 05:55:48.229807	Aryan Shetye has added a new post 'Good Friday'.	23	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
234	2025-04-02 05:58:09.945083	Aryan Shetye has updated an event 'Mahavir Jayanti'.	\N	14	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
235	2025-04-02 05:58:34.843377	Aryan Shetye has added a new post 'Mahavir Jayanti'.	24	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
236	2025-04-02 06:05:05.940139	Aryan Shetye updated the template post 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	2	\N
237	2025-04-02 06:05:20.429921	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
238	2025-04-02 06:05:21.421848	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
239	2025-04-02 06:05:21.589741	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
240	2025-04-02 06:05:21.749477	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
241	2025-04-02 06:05:21.908486	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
242	2025-04-02 06:05:22.49994	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
243	2025-04-02 06:05:22.677103	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
244	2025-04-02 06:05:22.836673	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
245	2025-04-02 06:05:23.012702	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
246	2025-04-02 06:05:23.188728	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
247	2025-04-02 06:05:23.396632	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
248	2025-04-02 06:05:24.021762	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
249	2025-04-02 06:05:24.213573	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
250	2025-04-02 06:05:28.997795	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
251	2025-04-02 06:05:29.181102	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
252	2025-04-02 06:05:29.494243	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
253	2025-04-02 06:05:29.676532	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
254	2025-04-02 06:05:32.173242	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
255	2025-04-02 06:05:37.422813	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
256	2025-04-02 06:05:37.773992	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
257	2025-04-02 06:06:24.483821	Manager Aryan has logged in	\N	\N	\N	manage@gmail.com	Manager Aryan	manager	User Logged In	24	\N	\N	\N	\N
258	2025-04-02 06:06:28.583073	User Aryan has logged in	\N	\N	\N	user@gmail.com	User Aryan	user	User Logged In	25	\N	\N	\N	\N
259	2025-04-02 06:06:31.710121	Guest Aryan has logged in	\N	\N	\N	guest@gmail.com	Guest Aryan	guest	User Logged In	26	\N	\N	\N	\N
260	2025-04-02 06:08:25.112919	Aryan Shetye has added a new post 'Welcoming Australia’s newest citizens'.	25	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
261	2025-04-02 06:37:56.346163	Aryan Shetye has updated an event 'Mahavir Jayanti'.	\N	14	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
262	2025-04-02 06:48:30.589457	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
263	2025-04-02 07:30:09.821622	Aryan Shetye updated the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	5	\N
264	2025-04-02 07:30:44.649316	Aryan Shetye deleted the template post 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Deleted	5	\N	\N	5	\N
265	2025-04-02 07:30:52.164417	Aryan Shetye updated the template post 'Monthly/ Weekly Visa grants'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	4	\N
266	2025-04-02 16:37:50.997282	Guest Aryan has logged in	\N	\N	\N	guest@gmail.com	Guest Aryan	guest	User Logged In	26	\N	\N	\N	\N
267	2025-04-08 11:12:40.57163	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
268	2025-04-08 11:13:31.530918	Aryan Shetye deleted the template post 'Monthly/ Weekly Visa grants'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Deleted	5	\N	\N	4	\N
269	2025-04-08 11:13:38.78473	Aryan Shetye deleted the template post 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Deleted	5	\N	\N	2	\N
270	2025-04-08 11:14:25.255793	Aryan Shetye has generated a new access token.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Generate Access Token	5	\N	\N	\N	Access Token
271	2025-04-08 11:14:28.769698	Aryan Shetye has generated a new access token.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Generate Access Token	5	\N	\N	\N	Access Token
272	2025-04-08 11:19:56.344142	Aryan Shetye deleted user Jane Smith).	\N	\N	2	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
273	2025-04-08 11:20:00.76749	Aryan Shetye deleted user John Doe).	\N	\N	1	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
274	2025-04-08 11:20:01.734136	Aryan Shetye deleted user John Doe).	\N	\N	1	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
275	2025-04-08 11:20:02.965021	Aryan Shetye deleted user John Doe).	\N	\N	1	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
276	2025-04-08 11:20:06.39981	Aryan Shetye deleted user Michael Johnson).	\N	\N	3	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
277	2025-04-08 11:20:10.972807	Aryan Shetye deleted user John Doe).	\N	\N	1	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
278	2025-04-08 11:20:26.054023	Guest Aryan has logged in	\N	\N	\N	guest@gmail.com	Guest Aryan	guest	User Logged In	26	\N	\N	\N	\N
279	2025-04-08 11:20:38.815318	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
280	2025-04-08 11:20:45.903452	Aryan Shetye deleted post Rama Navami.	17	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
281	2025-04-08 11:20:49.535898	Aryan Shetye deleted post Annual indexation of skilled visa income thresholds from 1 July 2025.	21	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
282	2025-04-08 11:20:53.063052	Aryan Shetye deleted post Victory.	20	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
283	2025-04-08 11:20:56.816691	Aryan Shetye deleted post New Designated Area Migration Agreement for Northern Territory.	18	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
284	2025-04-08 11:21:00.303551	Aryan Shetye deleted post Welcoming Australia’s newest citizens.	19	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
285	2025-04-08 11:21:04.807408	Aryan Shetye deleted post Welcoming Australia’s newest citizens.	25	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
286	2025-04-08 11:21:08.447038	Aryan Shetye deleted post Mahavir Jayanti.	24	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
287	2025-04-08 11:21:12.871941	Aryan Shetye deleted post Good Friday.	23	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
288	2025-04-08 11:21:16.935452	Aryan Shetye deleted post New Designated Area Migration Agreement for Northern Territory.	22	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
289	2025-04-08 11:21:41.68843	Aryan Shetye deleted the event 'Mahavir Jayanti'.	\N	14	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event deleted	5	\N	\N	\N	\N
290	2025-04-08 11:21:45.631496	Aryan Shetye deleted the event 'Good Friday'.	\N	15	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event deleted	5	\N	\N	\N	\N
291	2025-04-08 11:43:54.615176	Aryan Shetye deleted the template post 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Deleted	5	\N	\N	7	\N
292	2025-04-08 12:34:34.659829	Aryan Shetye deleted the template post 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Deleted	5	\N	\N	8	\N
293	2025-04-08 12:34:37.944063	Aryan Shetye deleted the template post 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Deleted	5	\N	\N	6	\N
294	2025-04-08 12:37:34.816885	Aryan Shetye deleted the template 'Monthly/ Weekly Visa grants'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Deleted	5	\N	3	\N	\N
295	2025-04-08 12:37:38.074958	Aryan Shetye deleted the template 'Successful Visas Processed till Now'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Deleted	5	\N	4	\N	\N
296	2025-04-08 13:02:08.158204	Aryan Shetye uploaded a new profile image.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Profile Img Uploaded	5	\N	\N	\N	\N
297	2025-04-08 13:02:08.191288	Aryan Shetye has updated user Aryan Shetye.	\N	\N	5	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	aus_users updated	5	\N	\N	\N	\N
298	2025-04-08 14:30:00.418713	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
299	2025-04-08 14:30:15.210922	Aryan Shetye deleted the event 'Eid-ul-Fitar'.	\N	7	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event deleted	5	\N	\N	\N	\N
300	2025-04-08 14:30:17.906066	Aryan Shetye deleted the event 'Rama Navami'.	\N	6	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event deleted	5	\N	\N	\N	\N
301	2025-04-08 14:30:23.826953	Aryan Shetye deleted the event 'Holi '.	\N	5	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event deleted	5	\N	\N	\N	\N
302	2025-04-08 14:30:26.065234	Aryan Shetye deleted the event 'Event'.	\N	13	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event deleted	5	\N	\N	\N	\N
303	2025-04-08 14:30:28.841818	Aryan Shetye deleted the event 'Gudi Padwa'.	\N	12	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event deleted	5	\N	\N	\N	\N
304	2025-04-09 05:44:57.808217	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
305	2025-04-09 05:47:52.037544	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
306	2025-04-09 05:53:54.859685	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
307	2025-04-09 05:58:00.346523	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
308	2025-04-09 06:01:44.665731	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
309	2025-04-09 06:06:12.798546	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
310	2025-04-09 06:06:54.197249	Aryan Shetye has added a new event 'Mahavir Jayanti'.	\N	16	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Added	5	\N	\N	\N	\N
311	2025-04-09 06:08:37.034779	Aryan Shetye has added a new event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Added	5	\N	\N	\N	\N
312	2025-04-09 06:09:05.788457	Aryan Shetye has added a new event 'Easter Day '.	\N	18	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Added	5	\N	\N	\N	\N
317	2025-04-09 07:31:50.461219	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
321	2025-04-09 07:34:39.21406	Aryan Shetye has added a new post 'Good Friday'.	29	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
327	2025-04-09 08:43:57.137713	Manager Aryan has logged in	\N	\N	\N	manage@gmail.com	Manager Aryan	manager	User Logged In	24	\N	\N	\N	\N
313	2025-04-09 06:18:57.364338	Aryan Shetye has added a new post ''The chaos will be unreal': Donald Trump terminates legal status for 500,000 immigrants'.	26	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
314	2025-04-09 06:19:05.42983	Aryan Shetye has updated an event 'Mahavir Jayanti'.	\N	16	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
315	2025-04-09 06:19:34.045164	Aryan Shetye has added a new post 'Mahavir Jayanti'.	27	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
323	2025-04-09 08:42:20.185129	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
324	2025-04-09 08:42:29.14648	User Aryan has logged in	\N	\N	\N	user@gmail.com	User Aryan	user	User Logged In	25	\N	\N	\N	\N
326	2025-04-09 08:43:44.648171	User Aryan has added a new post 'Easter Day '.	30	\N	\N	user@gmail.com	User Aryan	user	Post Added	25	\N	\N	\N	\N
328	2025-04-09 08:44:55.134533	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
316	2025-04-09 06:22:18.50375	Aryan Shetye updated the template post 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	9	\N
318	2025-04-09 07:31:50.682524	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
319	2025-04-09 07:32:51.477918	Aryan Shetye has added a new post 'General'.	28	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
320	2025-04-09 07:33:03.253142	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
322	2025-04-09 07:34:56.201197	Aryan Shetye updated the template post 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	9	\N
325	2025-04-09 08:42:34.134823	User Aryan has updated an event 'Easter Day '.	\N	18	\N	user@gmail.com	User Aryan	user	Event Updated	25	\N	\N	\N	\N
329	2025-04-09 09:55:22.060251	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
330	2025-04-09 09:56:36.770836	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
331	2025-04-11 05:37:12.470226	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
332	2025-04-11 05:59:25.271427	Aryan Shetye deleted the parameter 'audience'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	45	\N	\N	\N
333	2025-04-11 05:59:36.110861	Aryan Shetye has added a new parameter audience.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	583	\N	\N	\N
334	2025-04-11 06:01:28.22033	Aryan Shetye updated parameter 'auto_select_22_5'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter updated	5	50	\N	\N	\N
335	2025-04-11 06:09:13.103781	Aryan Shetye has updated an event 'Mahavir Jayanti'.	\N	16	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
336	2025-04-11 06:23:47.384527	Aryan Shetye has added a new post 'From 'woke' debates to tariffs: How week one of the election campaign unfolded'.	31	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
337	2025-04-11 06:25:00.606988	Aryan Shetye has updated an event 'Mahavir Jayanti'.	\N	16	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
338	2025-04-11 06:25:52.823636	Aryan Shetye has added a new post 'Mahavir Jayanti'.	32	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
339	2025-04-11 07:21:08.786746	Aryan Shetye has added a new template 'Visa Grant Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Added	5	\N	5	\N	\N
340	2025-04-11 07:23:35.108426	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
341	2025-04-11 07:24:13.605083	Aryan Shetye has generated a new access token.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Generate Access Token	5	\N	\N	\N	Access Token
342	2025-04-11 07:24:14.422373	Aryan Shetye has generated a new access token.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Generate Access Token	5	\N	\N	\N	Access Token
343	2025-04-11 07:27:41.442133	Aryan Shetye updated the template post 'Visa Grant Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	10	\N
344	2025-04-11 07:32:13.030924	Aryan Shetye deleted the template 'Visa Grant Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Deleted	5	\N	5	\N	\N
345	2025-04-11 07:32:18.710754	Aryan Shetye deleted the template post 'Visa Grant Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Deleted	5	\N	\N	10	\N
346	2025-04-11 07:33:21.903085	Aryan Shetye deleted post Mahavir Jayanti.	32	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
347	2025-04-11 11:00:59.575121	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
348	2025-04-11 11:01:43.147264	Aryan Shetye has updated post 'Good Friday'.	29	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
349	2025-04-11 11:16:28.656878	Aryan Shetye has updated API credential for facebook_page_id	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	facebook_page_id
350	2025-04-11 11:16:28.864029	Aryan Shetye has updated API credential for facebook_access_token	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	facebook_access_token
351	2025-04-12 03:43:35.707713	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
352	2025-04-12 04:10:43.819113	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
353	2025-04-12 04:13:05.675231	Manager Aryan has logged in	\N	\N	\N	manage@gmail.com	Manager Aryan	manager	User Logged In	24	\N	\N	\N	\N
354	2025-04-12 04:13:13.17592	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
355	2025-04-12 04:17:54.302754	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
356	2025-04-12 04:18:53.633555	Aryan Shetye has added new user Michael Johnson.	\N	\N	27	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	New user added	5	\N	\N	\N	\N
357	2025-04-12 04:21:19.411171	Aryan Shetye deleted user Michael Johnson).	\N	\N	27	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
358	2025-04-12 04:21:24.868163	Aryan Shetye has added new user Michael Johnson.	\N	\N	28	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	New user added	5	\N	\N	\N	\N
359	2025-04-12 04:23:13.702939	Aryan Shetye reset the password for Michael Johnson.	\N	\N	28	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Password Reset by Admin	5	\N	\N	\N	\N
360	2025-04-12 04:23:36.395413	Aryan Shetye reset the password for Michael Johnson.	\N	\N	28	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Password Reset by Admin	5	\N	\N	\N	\N
361	2025-04-12 04:23:40.168484	Aryan Shetye deleted user Michael Johnson).	\N	\N	28	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
362	2025-04-12 04:23:51.814357	Aryan Shetye has added new user Michael Johnson.	\N	\N	29	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	New user added	5	\N	\N	\N	\N
363	2025-04-12 04:24:19.616362	Aryan Shetye deleted user Michael Johnson).	\N	\N	29	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
364	2025-04-12 04:24:53.060424	Aryan Shetye has added new user Michael Johnson.	\N	\N	30	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	New user added	5	\N	\N	\N	\N
365	2025-04-12 04:25:14.454329	Aryan Shetye deleted user Michael Johnson).	\N	\N	30	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
366	2025-04-12 04:27:05.574404	Aryan Shetye has added new user Michael Johnson.	\N	\N	31	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	New user added	5	\N	\N	\N	\N
367	2025-04-12 04:27:57.861238	Aryan Shetye deleted user Michael Johnson).	\N	\N	31	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User deleted	5	\N	\N	\N	\N
368	2025-04-12 05:04:52.862178	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
369	2025-04-12 05:06:29.074665	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
370	2025-04-12 05:07:54.936045	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
374	2025-04-12 05:14:50.382132	Aryan Shetye updated parameter 'auto_select_22_0'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter updated	5	47	\N	\N	\N
375	2025-04-12 05:38:21.719785	Aryan Shetye updated the template post 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Post Updated	5	\N	\N	9	\N
371	2025-04-12 05:11:17.374778	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
372	2025-04-12 05:14:09.480321	Aryan Shetye deleted the parameter 'audience'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	583	\N	\N	\N
373	2025-04-12 05:14:14.113793	Aryan Shetye has added a new parameter audience.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	584	\N	\N	\N
376	2025-04-18 05:56:40.819372	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
377	2025-04-18 05:57:25.494464	Aryan Shetye has updated post 'Good Friday'.	29	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
378	2025-04-18 06:00:58.852965	Aryan Shetye updated and instantly posted 'Good Friday'.	29	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated 	5	\N	\N	\N	\N
379	2025-04-18 06:03:02.533197	Aryan Shetye updated and instantly posted 'Easter Day '.	30	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated 	5	\N	\N	\N	\N
380	2025-04-18 06:06:31.236796	Aryan Shetye has updated post 'Good Friday'.	29	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
381	2025-04-18 06:07:35.617308	Aryan Shetye has deleted their profile image.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Profile Image Deleted	5	\N	\N	\N	\N
382	2025-04-18 10:42:01.58122	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
383	2025-04-18 11:01:47.232298	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
384	2025-04-18 11:03:48.804161	Aryan Shetye updated and instantly posted 'Good Friday'.	29	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated 	5	\N	\N	\N	\N
385	2025-04-18 11:04:52.74683	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
386	2025-04-18 11:05:40.640466	Aryan Shetye has added a new post 'Good Friday'.	33	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
387	2025-04-18 11:06:17.17309	Aryan Shetye has updated API credential for twitter_customer_key	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	twitter_customer_key
388	2025-04-18 11:06:17.180451	Aryan Shetye has updated API credential for twitter_customer_secret	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	twitter_customer_secret
389	2025-04-18 11:06:17.189153	Aryan Shetye has updated API credential for twitter_access_token	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	twitter_access_token
390	2025-04-18 11:06:17.197985	Aryan Shetye has updated API credential for twitter_access_secret	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	twitter_access_secret
391	2025-04-18 11:06:40.166168	Aryan Shetye updated and instantly posted 'Good Friday'.	33	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated 	5	\N	\N	\N	\N
392	2025-04-22 12:54:06.329421	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
393	2025-04-23 02:33:28.741353	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
394	2025-04-23 04:18:51.705208	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
395	2025-04-23 05:22:37.977226	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
396	2025-04-24 03:48:34.459668	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
397	2025-04-24 05:37:02.958071	Aryan Shetye has updated API credential for twitter_customer_secret	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	twitter_customer_secret
398	2025-04-24 05:37:02.95907	Aryan Shetye has updated API credential for twitter_customer_key	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	twitter_customer_key
399	2025-04-24 05:37:03.103992	Aryan Shetye has updated API credential for twitter_access_token	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	twitter_access_token
400	2025-04-24 05:37:03.153279	Aryan Shetye has updated API credential for twitter_access_secret	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	twitter_access_secret
401	2025-04-24 05:37:36.823699	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
402	2025-04-24 05:37:55.341923	Aryan Shetye has posted immediately: 'Good Friday'	34	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
403	2025-04-24 06:08:04.151677	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
404	2025-04-24 07:35:45.274354	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
405	2025-04-24 09:44:35.107944	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
406	2025-04-24 11:05:42.989494	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
407	2025-04-24 11:11:34.837428	Aryan Shetye deleted the parameter 'platform'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	1	\N	\N	\N
408	2025-04-24 11:11:37.16452	Aryan Shetye deleted the parameter 'platform'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	2	\N	\N	\N
409	2025-04-24 11:11:39.323448	Aryan Shetye deleted the parameter 'platform'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	3	\N	\N	\N
410	2025-04-24 11:11:42.382365	Aryan Shetye deleted the parameter 'platform'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	4	\N	\N	\N
411	2025-04-24 11:12:03.17964	Aryan Shetye has added a new parameter platform.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	585	\N	\N	\N
412	2025-04-24 11:14:10.057835	Aryan Shetye has added a new parameter platform.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	586	\N	\N	\N
413	2025-04-24 11:14:12.675422	Aryan Shetye deleted the parameter 'platform'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	585	\N	\N	\N
414	2025-04-24 11:14:24.441173	Aryan Shetye has added a new parameter platform.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	587	\N	\N	\N
415	2025-04-24 11:14:39.763665	Aryan Shetye has added a new parameter platform.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	588	\N	\N	\N
416	2025-04-24 11:24:44.543014	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
417	2025-04-24 11:46:07.552197	Aryan Shetye has added a new parameter platform.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	589	\N	\N	\N
418	2025-04-24 11:46:14.209519	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
419	2025-04-24 11:55:23.869479	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
420	2025-04-24 12:01:46.516762	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
421	2025-04-24 12:06:31.061242	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
422	2025-04-24 12:34:43.479386	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
423	2025-04-24 12:34:47.462413	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
424	2025-04-24 12:34:53.989936	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
425	2025-04-24 12:35:06.400962	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
426	2025-04-24 12:37:26.548926	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
427	2025-04-24 13:10:23.634722	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
428	2025-04-24 13:10:50.231859	Aryan Shetye has updated an event 'Easter Day '.	\N	18	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
429	2025-04-24 13:21:09.359755	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
430	2025-04-24 13:37:24.978826	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
431	2025-04-24 13:44:45.936585	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
432	2025-04-25 06:09:49.957252	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
433	2025-04-25 06:10:50.643828	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
434	2025-04-25 06:11:07.826859	Aryan Shetye has added a new post 'Good Friday'.	35	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
435	2025-04-25 06:13:22.88913	Aryan Shetye updated and instantly posted 'Good Friday'.	35	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
436	2025-04-25 06:16:36.874411	Aryan Shetye duplicated post 'Good Friday' to new post ID 36.	36	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Duplicated	5	\N	\N	\N	\N
437	2025-05-02 03:51:12.068088	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
438	2025-05-03 04:06:19.837869	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
439	2025-05-06 03:25:00.280195	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
440	2025-05-06 03:27:13.576736	Aryan Shetye updated parameter 'auto_select_22_0'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter updated	5	47	\N	\N	\N
441	2025-05-06 10:40:53.777257	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
442	2025-05-06 11:12:43.975973	Aryan Shetye has added a new parameter platform.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	590	\N	\N	\N
443	2025-05-06 11:17:11.263484	Aryan Shetye has posted immediately: 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline'	37	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
444	2025-05-06 11:22:48.124483	Aryan Shetye duplicated post 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline' to new post ID 38.	38	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Duplicated	5	\N	\N	\N	\N
445	2025-05-06 11:23:07.239048	Aryan Shetye updated and instantly posted 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline'.	38	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
446	2025-05-06 11:24:32.009468	Aryan Shetye duplicated post 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline' to new post ID 39.	39	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Duplicated	5	\N	\N	\N	\N
447	2025-05-06 11:24:53.565244	Aryan Shetye has added a new parameter platform.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	591	\N	\N	\N
448	2025-05-06 11:25:18.485743	Aryan Shetye updated and instantly posted 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline'.	39	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
449	2025-05-06 11:26:50.02341	Aryan Shetye duplicated post 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline' to new post ID 40.	40	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Duplicated	5	\N	\N	\N	\N
450	2025-05-06 11:27:01.548858	Aryan Shetye updated and instantly posted 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline'.	40	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
451	2025-05-06 11:27:14.646734	Aryan Shetye duplicated post 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline' to new post ID 41.	41	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Duplicated	5	\N	\N	\N	\N
452	2025-05-06 11:27:25.86816	Aryan Shetye updated and instantly posted 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline'.	41	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
453	2025-05-06 11:27:47.021363	Aryan Shetye duplicated post 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline' to new post ID 42.	42	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Duplicated	5	\N	\N	\N	\N
454	2025-05-06 11:28:06.309039	Aryan Shetye updated and instantly posted 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline'.	42	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
455	2025-05-06 11:28:36.377264	Aryan Shetye duplicated post 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline' to new post ID 43.	43	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Duplicated	5	\N	\N	\N	\N
456	2025-05-06 11:28:52.948919	Aryan Shetye updated and instantly posted 'Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline'.	43	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
457	2025-05-06 11:30:18.767825	Aryan Shetye deleted post Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline.	41	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
469	2025-05-06 12:02:59.975983	Aryan Shetye has updated an event 'Easter Day '.	\N	18	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
472	2025-05-06 12:06:31.314598	Aryan Shetye deleted the parameter 'platform'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	588	\N	\N	\N
458	2025-05-06 11:30:22.48758	Aryan Shetye deleted post Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline.	42	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
459	2025-05-06 11:30:25.536204	Aryan Shetye deleted post Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline.	40	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
460	2025-05-06 11:30:29.595138	Aryan Shetye deleted post Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline.	39	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
461	2025-05-06 11:30:32.960002	Aryan Shetye deleted post Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline.	38	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
462	2025-05-06 11:30:37.191369	Aryan Shetye deleted post Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline.	37	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
463	2025-05-06 11:30:41.031904	Aryan Shetye deleted post Good Friday.	29	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
464	2025-05-06 11:30:45.047848	Aryan Shetye deleted post Good Friday.	35	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
465	2025-05-06 11:30:50.271606	Aryan Shetye deleted post Good Friday.	36	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
466	2025-05-06 11:30:58.455704	Aryan Shetye deleted post Good Friday.	33	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post deleted	5	\N	\N	\N	\N
470	2025-05-06 12:06:26.195383	Aryan Shetye deleted the parameter 'platform'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	586	\N	\N	\N
467	2025-05-06 11:34:39.5756	Aryan Shetye has updated the template 'Anniversary Post'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Template Updated	5	\N	2	\N	\N
468	2025-05-06 11:43:10.971107	Aryan Shetye has added a new post 'As US tourism drops, this Australian travel agency is facing a $100 million hit'.	44	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
471	2025-05-06 12:06:28.706622	Aryan Shetye deleted the parameter 'platform'.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter deleted	5	587	\N	\N	\N
473	2025-05-06 12:06:42.004478	Aryan Shetye has added a new parameter platform.	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Parameter Added	5	592	\N	\N	\N
474	2025-05-06 12:09:47.177498	Aryan Shetye has updated an event 'Easter Day '.	\N	18	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
475	2025-05-06 12:13:15.756884	Aryan Shetye has added a new post 'Easter Day '.	45	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
476	2025-05-06 12:35:14.726514	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
477	2025-05-06 12:39:16.766959	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
478	2025-05-06 12:40:08.074858	Aryan Shetye updated and instantly posted 'Easter Day '.	45	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
479	2025-05-06 12:42:39.259918	Aryan Shetye has updated API credential for instagram_page_id	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	instagram_page_id
480	2025-05-06 12:42:39.555675	Aryan Shetye has updated API credential for instagram_access_token	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Update API Credential	5	\N	\N	\N	instagram_access_token
481	2025-05-06 12:43:09.295638	Aryan Shetye updated and instantly posted 'As US tourism drops, this Australian travel agency is facing a $100 million hit'.	44	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Updated	5	\N	\N	\N	\N
482	2025-05-06 12:48:38.302813	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
483	2025-05-06 12:50:48.76364	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
484	2025-05-06 12:51:36.225873	Aryan Shetye has posted immediately: 'Good Friday'	46	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Post Added	5	\N	\N	\N	\N
485	2025-05-13 03:57:23.788814	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
486	2025-05-13 04:13:58.213329	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
487	2025-05-13 11:28:07.491801	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
488	2025-05-13 11:36:54.870381	Aryan Shetye has updated an event 'Easter Day '.	\N	18	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
489	2025-05-13 13:09:39.5664	Aryan Shetye has updated an event 'Easter Day '.	\N	18	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
490	2025-05-15 06:05:29.94252	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
491	2025-05-19 05:18:06.585988	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
492	2025-05-19 05:18:44.083412	Aryan Shetye has updated an event 'Good Friday'.	\N	17	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	Event Updated	5	\N	\N	\N	\N
493	2025-05-19 06:12:03.373369	Aryan Shetye has logged in	\N	\N	\N	aryanshetye9168513411@gmail.com	Aryan Shetye	admin	User Logged In	5	\N	\N	\N	\N
\.


--
-- Data for Name: news_items; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.news_items (newsid, newspull_date, article_title, article_content, article_url, article_image, article_posted_date, article_summary) FROM stdin;
\.


--
-- Data for Name: parameter; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.parameter (paraid, param_type, param_value) FROM stdin;
5	goal	Brand engagement
6	goal	Lead generation
8	audience	Professionals
9	audience	Aspirants looking to study
10	audience	Aspirants looking to work
11	tone	Professional
12	tone	Authoritative
13	tone	Insightful
14	tone	Friendly
15	tone	Engaging
16	tone	Community focused
17	tone	Inspiring
18	tone	Relatable
19	tone	Celebratory
20	tone	Casual
21	tone	Heartfelt
22	source	News Article
23	source	Internal Analysis
24	source	Calender
25	source	Market Trend
26	source	Client Feedback
27	source	Events
48	auto_select_22_2	1
49	auto_select_22_1	5
51	auto_select_23_0	45,8
52	auto_select_23_1	6
53	auto_select_23_2	4
54	auto_select_23_5	12,13
55	auto_select_24_2	1
56	auto_select_24_1	6
57	auto_select_24_0	10
58	auto_select_24_5	14,16
59	auto_select_25_1	5
60	auto_select_25_2	2
61	auto_select_25_5	15,13
62	auto_select_25_0	8,45
63	auto_select_26_1	6
64	auto_select_26_2	3
65	auto_select_26_5	14,15
66	auto_select_26_0	9
67	auto_select_27_1	5
68	auto_select_27_2	4
69	auto_select_27_0	45,10
70	auto_select_27_5	16,15
72	auto_select_71_0	8,45
74	timeZone	Africa/Abidjan
75	timeZone	Africa/Accra
76	timeZone	Africa/Addis_Ababa
77	timeZone	Africa/Algiers
78	timeZone	Africa/Asmara
79	timeZone	Africa/Asmera
80	timeZone	Africa/Bamako
81	timeZone	Africa/Bangui
82	timeZone	Africa/Banjul
83	timeZone	Africa/Bissau
84	timeZone	Africa/Blantyre
85	timeZone	Africa/Brazzaville
86	timeZone	Africa/Bujumbura
87	timeZone	Africa/Cairo
88	timeZone	Africa/Casablanca
89	timeZone	Africa/Ceuta
90	timeZone	Africa/Conakry
91	timeZone	Africa/Dakar
92	timeZone	Africa/Dar_es_Salaam
93	timeZone	Africa/Djibouti
94	timeZone	Africa/Douala
95	timeZone	Africa/El_Aaiun
96	timeZone	Africa/Freetown
97	timeZone	Africa/Gaborone
98	timeZone	Africa/Harare
99	timeZone	Africa/Johannesburg
100	timeZone	Africa/Juba
101	timeZone	Africa/Kampala
102	timeZone	Africa/Khartoum
103	timeZone	Africa/Kigali
104	timeZone	Africa/Kinshasa
105	timeZone	Africa/Lagos
106	timeZone	Africa/Libreville
107	timeZone	Africa/Lome
108	timeZone	Africa/Luanda
109	timeZone	Africa/Lubumbashi
110	timeZone	Africa/Lusaka
111	timeZone	Africa/Malabo
112	timeZone	Africa/Maputo
113	timeZone	Africa/Maseru
114	timeZone	Africa/Mbabane
115	timeZone	Africa/Mogadishu
116	timeZone	Africa/Monrovia
117	timeZone	Africa/Nairobi
118	timeZone	Africa/Ndjamena
119	timeZone	Africa/Niamey
120	timeZone	Africa/Nouakchott
121	timeZone	Africa/Ouagadougou
122	timeZone	Africa/Porto-Novo
123	timeZone	Africa/Sao_Tome
124	timeZone	Africa/Timbuktu
125	timeZone	Africa/Tripoli
126	timeZone	Africa/Tunis
127	timeZone	Africa/Windhoek
128	timeZone	America/Adak
129	timeZone	America/Anchorage
130	timeZone	America/Anguilla
131	timeZone	America/Antigua
132	timeZone	America/Araguaina
133	timeZone	America/Argentina/Buenos_Aires
134	timeZone	America/Argentina/Catamarca
135	timeZone	America/Argentina/ComodRivadavia
136	timeZone	America/Argentina/Cordoba
137	timeZone	America/Argentina/Jujuy
138	timeZone	America/Argentina/La_Rioja
139	timeZone	America/Argentina/Mendoza
50	auto_select_22_5	11
47	auto_select_22_0	0,45,9,584,8
140	timeZone	America/Argentina/Rio_Gallegos
141	timeZone	America/Argentina/Salta
142	timeZone	America/Argentina/San_Juan
143	timeZone	America/Argentina/San_Luis
144	timeZone	America/Argentina/Tucuman
145	timeZone	America/Argentina/Ushuaia
146	timeZone	America/Aruba
147	timeZone	America/Asuncion
148	timeZone	America/Atikokan
149	timeZone	America/Atka
150	timeZone	America/Bahia
151	timeZone	America/Bahia_Banderas
152	timeZone	America/Barbados
153	timeZone	America/Belem
154	timeZone	America/Belize
155	timeZone	America/Blanc-Sablon
156	timeZone	America/Boa_Vista
157	timeZone	America/Bogota
158	timeZone	America/Boise
159	timeZone	America/Buenos_Aires
160	timeZone	America/Cambridge_Bay
161	timeZone	America/Campo_Grande
162	timeZone	America/Cancun
163	timeZone	America/Caracas
164	timeZone	America/Catamarca
165	timeZone	America/Cayenne
166	timeZone	America/Cayman
167	timeZone	America/Chicago
168	timeZone	America/Chihuahua
169	timeZone	America/Ciudad_Juarez
170	timeZone	America/Coral_Harbour
171	timeZone	America/Cordoba
172	timeZone	America/Costa_Rica
173	timeZone	America/Coyhaique
174	timeZone	America/Creston
175	timeZone	America/Cuiaba
176	timeZone	America/Curacao
177	timeZone	America/Danmarkshavn
178	timeZone	America/Dawson
179	timeZone	America/Dawson_Creek
180	timeZone	America/Denver
181	timeZone	America/Detroit
182	timeZone	America/Dominica
183	timeZone	America/Edmonton
184	timeZone	America/Eirunepe
185	timeZone	America/El_Salvador
186	timeZone	America/Ensenada
187	timeZone	America/Fort_Nelson
188	timeZone	America/Fort_Wayne
189	timeZone	America/Fortaleza
190	timeZone	America/Glace_Bay
191	timeZone	America/Godthab
192	timeZone	America/Goose_Bay
193	timeZone	America/Grand_Turk
194	timeZone	America/Grenada
195	timeZone	America/Guadeloupe
196	timeZone	America/Guatemala
197	timeZone	America/Guayaquil
198	timeZone	America/Guyana
199	timeZone	America/Halifax
200	timeZone	America/Havana
201	timeZone	America/Hermosillo
202	timeZone	America/Indiana/Indianapolis
203	timeZone	America/Indiana/Knox
204	timeZone	America/Indiana/Marengo
205	timeZone	America/Indiana/Petersburg
206	timeZone	America/Indiana/Tell_City
207	timeZone	America/Indiana/Vevay
208	timeZone	America/Indiana/Vincennes
209	timeZone	America/Indiana/Winamac
210	timeZone	America/Indianapolis
211	timeZone	America/Inuvik
212	timeZone	America/Iqaluit
213	timeZone	America/Jamaica
214	timeZone	America/Jujuy
215	timeZone	America/Juneau
216	timeZone	America/Kentucky/Louisville
217	timeZone	America/Kentucky/Monticello
218	timeZone	America/Knox_IN
219	timeZone	America/Kralendijk
220	timeZone	America/La_Paz
221	timeZone	America/Lima
222	timeZone	America/Los_Angeles
223	timeZone	America/Louisville
224	timeZone	America/Lower_Princes
225	timeZone	America/Maceio
226	timeZone	America/Managua
227	timeZone	America/Manaus
228	timeZone	America/Marigot
229	timeZone	America/Martinique
230	timeZone	America/Matamoros
231	timeZone	America/Mazatlan
232	timeZone	America/Mendoza
233	timeZone	America/Menominee
234	timeZone	America/Merida
235	timeZone	America/Metlakatla
236	timeZone	America/Mexico_City
237	timeZone	America/Miquelon
238	timeZone	America/Moncton
239	timeZone	America/Monterrey
240	timeZone	America/Montevideo
241	timeZone	America/Montreal
242	timeZone	America/Montserrat
243	timeZone	America/Nassau
244	timeZone	America/New_York
245	timeZone	America/Nipigon
246	timeZone	America/Nome
247	timeZone	America/Noronha
248	timeZone	America/North_Dakota/Beulah
249	timeZone	America/North_Dakota/Center
250	timeZone	America/North_Dakota/New_Salem
251	timeZone	America/Nuuk
252	timeZone	America/Ojinaga
253	timeZone	America/Panama
254	timeZone	America/Pangnirtung
255	timeZone	America/Paramaribo
256	timeZone	America/Phoenix
257	timeZone	America/Port-au-Prince
258	timeZone	America/Port_of_Spain
259	timeZone	America/Porto_Acre
260	timeZone	America/Porto_Velho
261	timeZone	America/Puerto_Rico
262	timeZone	America/Punta_Arenas
263	timeZone	America/Rainy_River
264	timeZone	America/Rankin_Inlet
265	timeZone	America/Recife
266	timeZone	America/Regina
267	timeZone	America/Resolute
268	timeZone	America/Rio_Branco
269	timeZone	America/Rosario
270	timeZone	America/Santa_Isabel
271	timeZone	America/Santarem
272	timeZone	America/Santiago
273	timeZone	America/Santo_Domingo
274	timeZone	America/Sao_Paulo
275	timeZone	America/Scoresbysund
276	timeZone	America/Shiprock
277	timeZone	America/Sitka
278	timeZone	America/St_Barthelemy
279	timeZone	America/St_Johns
280	timeZone	America/St_Kitts
281	timeZone	America/St_Lucia
282	timeZone	America/St_Thomas
283	timeZone	America/St_Vincent
284	timeZone	America/Swift_Current
285	timeZone	America/Tegucigalpa
286	timeZone	America/Thule
287	timeZone	America/Thunder_Bay
288	timeZone	America/Tijuana
289	timeZone	America/Toronto
290	timeZone	America/Tortola
291	timeZone	America/Vancouver
292	timeZone	America/Virgin
293	timeZone	America/Whitehorse
294	timeZone	America/Winnipeg
295	timeZone	America/Yakutat
296	timeZone	America/Yellowknife
297	timeZone	Antarctica/Casey
298	timeZone	Antarctica/Davis
299	timeZone	Antarctica/DumontDUrville
300	timeZone	Antarctica/Macquarie
301	timeZone	Antarctica/Mawson
302	timeZone	Antarctica/McMurdo
303	timeZone	Antarctica/Palmer
304	timeZone	Antarctica/Rothera
305	timeZone	Antarctica/South_Pole
306	timeZone	Antarctica/Syowa
307	timeZone	Antarctica/Troll
308	timeZone	Antarctica/Vostok
309	timeZone	Arctic/Longyearbyen
310	timeZone	Asia/Aden
311	timeZone	Asia/Almaty
312	timeZone	Asia/Amman
313	timeZone	Asia/Anadyr
314	timeZone	Asia/Aqtau
315	timeZone	Asia/Aqtobe
316	timeZone	Asia/Ashgabat
317	timeZone	Asia/Ashkhabad
318	timeZone	Asia/Atyrau
319	timeZone	Asia/Baghdad
320	timeZone	Asia/Bahrain
321	timeZone	Asia/Baku
322	timeZone	Asia/Bangkok
323	timeZone	Asia/Barnaul
324	timeZone	Asia/Beirut
325	timeZone	Asia/Bishkek
326	timeZone	Asia/Brunei
327	timeZone	Asia/Calcutta
328	timeZone	Asia/Chita
329	timeZone	Asia/Choibalsan
330	timeZone	Asia/Chongqing
331	timeZone	Asia/Chungking
332	timeZone	Asia/Colombo
333	timeZone	Asia/Dacca
334	timeZone	Asia/Damascus
335	timeZone	Asia/Dhaka
336	timeZone	Asia/Dili
337	timeZone	Asia/Dubai
338	timeZone	Asia/Dushanbe
339	timeZone	Asia/Famagusta
340	timeZone	Asia/Gaza
341	timeZone	Asia/Harbin
342	timeZone	Asia/Hebron
343	timeZone	Asia/Ho_Chi_Minh
344	timeZone	Asia/Hong_Kong
345	timeZone	Asia/Hovd
346	timeZone	Asia/Irkutsk
347	timeZone	Asia/Istanbul
348	timeZone	Asia/Jakarta
349	timeZone	Asia/Jayapura
350	timeZone	Asia/Jerusalem
351	timeZone	Asia/Kabul
352	timeZone	Asia/Kamchatka
353	timeZone	Asia/Karachi
354	timeZone	Asia/Kashgar
355	timeZone	Asia/Kathmandu
356	timeZone	Asia/Katmandu
357	timeZone	Asia/Khandyga
358	timeZone	Asia/Kolkata
359	timeZone	Asia/Krasnoyarsk
360	timeZone	Asia/Kuala_Lumpur
361	timeZone	Asia/Kuching
362	timeZone	Asia/Kuwait
363	timeZone	Asia/Macao
364	timeZone	Asia/Macau
365	timeZone	Asia/Magadan
366	timeZone	Asia/Makassar
367	timeZone	Asia/Manila
368	timeZone	Asia/Muscat
369	timeZone	Asia/Nicosia
370	timeZone	Asia/Novokuznetsk
371	timeZone	Asia/Novosibirsk
372	timeZone	Asia/Omsk
373	timeZone	Asia/Oral
374	timeZone	Asia/Phnom_Penh
375	timeZone	Asia/Pontianak
376	timeZone	Asia/Pyongyang
377	timeZone	Asia/Qatar
378	timeZone	Asia/Qostanay
379	timeZone	Asia/Qyzylorda
380	timeZone	Asia/Rangoon
381	timeZone	Asia/Riyadh
382	timeZone	Asia/Saigon
383	timeZone	Asia/Sakhalin
384	timeZone	Asia/Samarkand
385	timeZone	Asia/Seoul
386	timeZone	Asia/Shanghai
387	timeZone	Asia/Singapore
388	timeZone	Asia/Srednekolymsk
389	timeZone	Asia/Taipei
390	timeZone	Asia/Tashkent
391	timeZone	Asia/Tbilisi
392	timeZone	Asia/Tehran
393	timeZone	Asia/Tel_Aviv
394	timeZone	Asia/Thimbu
395	timeZone	Asia/Thimphu
396	timeZone	Asia/Tokyo
397	timeZone	Asia/Tomsk
398	timeZone	Asia/Ujung_Pandang
399	timeZone	Asia/Ulaanbaatar
400	timeZone	Asia/Ulan_Bator
401	timeZone	Asia/Urumqi
402	timeZone	Asia/Ust-Nera
403	timeZone	Asia/Vientiane
404	timeZone	Asia/Vladivostok
405	timeZone	Asia/Yakutsk
406	timeZone	Asia/Yangon
407	timeZone	Asia/Yekaterinburg
408	timeZone	Asia/Yerevan
409	timeZone	Atlantic/Azores
410	timeZone	Atlantic/Bermuda
411	timeZone	Atlantic/Canary
412	timeZone	Atlantic/Cape_Verde
413	timeZone	Atlantic/Faeroe
414	timeZone	Atlantic/Faroe
415	timeZone	Atlantic/Jan_Mayen
416	timeZone	Atlantic/Madeira
417	timeZone	Atlantic/Reykjavik
418	timeZone	Atlantic/South_Georgia
419	timeZone	Atlantic/St_Helena
420	timeZone	Atlantic/Stanley
421	timeZone	Australia/ACT
422	timeZone	Australia/Adelaide
423	timeZone	Australia/Brisbane
424	timeZone	Australia/Broken_Hill
425	timeZone	Australia/Canberra
426	timeZone	Australia/Currie
427	timeZone	Australia/Darwin
428	timeZone	Australia/Eucla
429	timeZone	Australia/Hobart
430	timeZone	Australia/LHI
431	timeZone	Australia/Lindeman
432	timeZone	Australia/Lord_Howe
433	timeZone	Australia/Melbourne
434	timeZone	Australia/NSW
435	timeZone	Australia/North
436	timeZone	Australia/Perth
437	timeZone	Australia/Queensland
438	timeZone	Australia/South
439	timeZone	Australia/Sydney
440	timeZone	Australia/Tasmania
441	timeZone	Australia/Victoria
442	timeZone	Australia/West
443	timeZone	Australia/Yancowinna
444	timeZone	Brazil/Acre
445	timeZone	Brazil/DeNoronha
446	timeZone	Brazil/East
447	timeZone	Brazil/West
448	timeZone	CET
449	timeZone	CST6CDT
450	timeZone	Canada/Atlantic
451	timeZone	Canada/Central
452	timeZone	Canada/Eastern
453	timeZone	Canada/Mountain
454	timeZone	Canada/Newfoundland
455	timeZone	Canada/Pacific
456	timeZone	Canada/Saskatchewan
457	timeZone	Canada/Yukon
458	timeZone	Chile/Continental
459	timeZone	Chile/EasterIsland
460	timeZone	Cuba
461	timeZone	EET
462	timeZone	EST
463	timeZone	EST5EDT
464	timeZone	Egypt
465	timeZone	Eire
466	timeZone	Etc/GMT
467	timeZone	Etc/GMT+0
468	timeZone	Etc/GMT+1
469	timeZone	Etc/GMT+10
470	timeZone	Etc/GMT+11
471	timeZone	Etc/GMT+12
472	timeZone	Etc/GMT+2
473	timeZone	Etc/GMT+3
474	timeZone	Etc/GMT+4
475	timeZone	Etc/GMT+5
476	timeZone	Etc/GMT+6
477	timeZone	Etc/GMT+7
478	timeZone	Etc/GMT+8
479	timeZone	Etc/GMT+9
480	timeZone	Etc/GMT-0
481	timeZone	Etc/GMT-1
482	timeZone	Etc/GMT-10
483	timeZone	Etc/GMT-11
484	timeZone	Etc/GMT-12
485	timeZone	Etc/GMT-13
486	timeZone	Etc/GMT-14
487	timeZone	Etc/GMT-2
488	timeZone	Etc/GMT-3
489	timeZone	Etc/GMT-4
490	timeZone	Etc/GMT-5
491	timeZone	Etc/GMT-6
492	timeZone	Etc/GMT-7
493	timeZone	Etc/GMT-8
494	timeZone	Etc/GMT-9
495	timeZone	Etc/GMT0
496	timeZone	Etc/Greenwich
497	timeZone	Etc/UCT
498	timeZone	Etc/UTC
499	timeZone	Etc/Universal
500	timeZone	Etc/Zulu
501	timeZone	Europe/Amsterdam
502	timeZone	Europe/Andorra
503	timeZone	Europe/Astrakhan
504	timeZone	Europe/Athens
505	timeZone	Europe/Belfast
506	timeZone	Europe/Belgrade
507	timeZone	Europe/Berlin
508	timeZone	Europe/Bratislava
509	timeZone	Europe/Brussels
510	timeZone	Europe/Bucharest
511	timeZone	Europe/Budapest
512	timeZone	Europe/Busingen
513	timeZone	Europe/Chisinau
514	timeZone	Europe/Copenhagen
515	timeZone	Europe/Dublin
516	timeZone	Europe/Gibraltar
517	timeZone	Europe/Guernsey
518	timeZone	Europe/Helsinki
519	timeZone	Europe/Isle_of_Man
520	timeZone	Europe/Istanbul
521	timeZone	Europe/Jersey
522	timeZone	Europe/Kaliningrad
523	timeZone	Europe/Kiev
524	timeZone	Europe/Kirov
525	timeZone	Europe/Kyiv
526	timeZone	Europe/Lisbon
527	timeZone	Europe/Ljubljana
528	timeZone	Europe/London
529	timeZone	Europe/Luxembourg
530	timeZone	Europe/Madrid
531	timeZone	Europe/Malta
532	timeZone	Europe/Mariehamn
533	timeZone	Europe/Minsk
534	timeZone	Europe/Monaco
535	timeZone	Europe/Moscow
536	timeZone	Europe/Nicosia
537	timeZone	Europe/Oslo
538	timeZone	Europe/Paris
539	timeZone	Europe/Podgorica
540	timeZone	Europe/Prague
541	timeZone	Europe/Riga
542	timeZone	Europe/Rome
543	timeZone	Europe/Samara
544	timeZone	Europe/San_Marino
545	timeZone	Europe/Sarajevo
546	timeZone	Europe/Saratov
547	timeZone	Europe/Simferopol
548	timeZone	Europe/Skopje
549	timeZone	Europe/Sofia
550	timeZone	Europe/Stockholm
551	timeZone	Europe/Tallinn
552	timeZone	Europe/Tirane
553	timeZone	Europe/Ulyanovsk
554	timeZone	Europe/Uzhgorod
555	timeZone	Europe/Vaduz
556	timeZone	Europe/Vatican
557	timeZone	Europe/Vienna
558	timeZone	Europe/Vilnius
559	timeZone	Europe/Volgograd
560	timeZone	Europe/Warsaw
561	timeZone	Europe/Zagreb
562	timeZone	Europe/Zaporozhye
563	timeZone	Europe/Zurich
564	timeZone	UTC
565	timeZone	Universal
566	timeZone	WET
567	timeZone	Zulu
568	chatGpt	gpt-3.5-turbo
569	chatGpt	gpt-4
570	chatGpt	gpt-4-turbo
571	chatGpt	gpt-4o
572	chatGpt	gpt-4o-mini
573	chatGpt	o1
576	chatGpt	o3-mini
584	audience	Student
589	platform	Facebook
590	platform	Linkedin
591	platform	Instagram
592	platform	Twitter
\.


--
-- Data for Name: posts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.posts (postid, post_schedule_date_time, post_posted_date_time, post_img_url, post_goal, posting_platform, tonality, target_audience, post_content, post_status, newsid, generated_hashtags, posted_by, schedule_by, post_title, post_source, post_instructions, eventid, time_zone, posted, chatgpt_model, image_url, posting_for, facebook_image_url, facebook_image_upload, facebook_video_url, insta_image_url, insta_image_upload, insta_video_url, linkedin_image_url, linkedin_image_upload, linkedin_video_url, linkedin_docs, twitter_image_url, twitter_image_upload, twitter_video_url, facebook_content, twitter_content, insta_content, linkedin_content, api_group_ids) FROM stdin;
27	2025-04-10 11:49:00	\N		Brand engagement	Linkedin	Engaging,Community focused	Aspirants looking to work,Student	🎉 To all our fantastic Code4X community members, today, we celebrate the spirit of Mahavir Jayanti – a festival that deeply resonates with values such as peace, courage, and compassion.🕊 These are not just values, but a reflection of our common aspirations at Code4X, whether we’re guiding students on education pathways🎓 or assisting migrants with their new ventures right here in Australia.🇦🇺<br><br>In today's fast-paced world🌐, let us take a moment to reflect on the wisdom Mahavir Jayanti imparts with a friendly nod to the cultural diversity that makes Australia so vibrant.💖 We're honoured to journey with you. Keep chasing your dreams, mates!<br><br>🌟Joins us in recognising this day that fosters unity, resilience and humanity.🙌  Head over to our website [Code4X.com](https://www.Code4X.com/) to learn more about us!  <br><br>#MahavirJayanti2025 #Code4X #EducationConsultancy #MigrationConsultancy #Australia #Students #Migrants #Culture #Unity #Resilience #Compassion #ChaseYourDreams #CommunitySpirit	Save Draft	0		5		Mahavir Jayanti	Events		\N	Australia/Sydney	f	gpt-4	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
28	2025-04-13 13:01:00	\N		Lead generation	Twitter	Friendly,Engaging	Aspirants looking to study	"Looking for a seamless migration & educational journey in Australia? 🇦🇺We've got your back at Code4X, where your dreams take flight!✈️ Visit Code4X.com today! #StudyInAustralia #MigrateToAustralia #Code4X #EducationConsultancy #DreamHigher #YourPartnerInSuccess #AustraliaCalling #ExploreAustralia #MigrationExperts #EducationAustralia #YourFutureStartsHere #GoAustralia #ExperienceAustralia #StudyAbroadAustralia #AussieLife"	Save Draft	0		5		General	Client Feedback	Nice services provided	\N	Australia/Sydney	f	gpt-4	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
26	2025-04-09 11:48:00	\N		Brand engagement	Facebook	Professional,Insightful	Aspirants looking to study,Student	Feeling unsettled with the enormous immigration shift in the US? 😧 Don't let the fear grip your dreams! Code4X, Australia's leading Migration & Education Consultancy here to guide you. 🌐🎓🔝<br><br>#Code4X #AustralianEducation #StudyInAustralia #MigrationExperts #SecureFuture #MelbourneStudents #AussieLife #StudyAbroad #MigrantSupport #SayNoToFear #DreamBig #EducationConsultancy #TheAustralianWay #OpportunityKnocks #LetsGuideYou #StartYourJourneyWithUs	Save Draft	0		5		'The chaos will be unreal': Donald Trump terminates legal status for 500,000 immigrants	News Article		\N	Australia/Sydney	f	gpt-4	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
31	2025-04-11 11:53:00	\N		Brand engagement	Facebook	Professional	Aspirants looking to study	"Looking to maximise your study prospects in the land down under? 🇦🇺 At Code4X, we navigate you through Australia's education system & migration laws, keeping you updated with every new political development. Trust us, we're following the headlines every day so you don't have to! Click https://www.Code4X.com/ to start your journey 🚀<br><br>#Code4X #EducationConsultancy #StudyInAustralia #MigrationAustralia #StudentVisa #EducationInAustralia #InternationalStudents #StudyAbroad #AustralianEducation #EducationConsultants #StudyOverseas #EducationIsFreedom #KnowledgeIsPower #GlobalEducation"	Schedule Post	0		5		From 'woke' debates to tariffs: How week one of the election campaign unfolded	News Article		\N	Australia/Sydney	t	gpt-4	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
30	2025-04-20 14:12:00	\N		Brand engagement	Linkedin	Engaging,Community focused	Aspirants looking to work,Student	Happy Easter, Mates! 🐣 We at Code4X celebrate the joy of new beginnings today, just as you are embarking on your migration and educational journey in Australia! Let's symbolize this day, full of hopes, dreams and aspirations, with the spirit of an egg, which signifies a beautiful start. Remember, if you ever need assistance with your roadmap to a successful career in Australia, we're here to help. Connect with us at www.Code4X.com today! Hoppy Easter! #Code4X #EducationInAustralia #MigrationConsultancy #CareerInAustralia #NewBeginnings #EducationConsultancy #WorkInAustralia #Easter2025 #HoppyEaster #EasterInAustralia #EasterSunday #AustraliaMigration #EasterCelebrations #StudyInAustralia #EasterDay	posted	0		5		Easter Day 	Events		\N	Australia/Sydney	t	gpt-4	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
34	2025-04-24 11:07:00	\N		Brand engagement	Twitter	Engaging,Community focused	Aspirants looking to work	"Good on ya, mates, on this Good Friday! Celebrate it right with your loved ones. Aussizz Group is here to make your Australian journey smoother! 🇦🇺🐨 #GoodFriday #AussizzGroup #Australia #AussieLife #StudyInAustralia #MigrateToAustralia #WorkInAustralia #AusLife #DownUnder #AussieDreams #OzLife #AustralianJourney #GdayMate"	Posting Error: twitter	0		5		Good Friday	Events		\N	Australia/Sydney	f	gpt-4		\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
45	2025-05-07 17:39:00	2025-05-06 12:13:15.748472		Brand engagement,Lead generation	Facebook	Engaging,Community focused,Authoritative	Aspirants looking to work,Student	<p>&quot;Happy&nbsp;Easter&nbsp;to&nbsp;our&nbsp;incredible&nbsp;Code4x&nbsp;family!&nbsp;🐣&nbsp;Feel&nbsp;trapped&nbsp;in&nbsp;your&nbsp;career&nbsp;or&nbsp;studies?&nbsp;Easter&nbsp;is&nbsp;a&nbsp;time&nbsp;for&nbsp;rebirth,&nbsp;and&nbsp;so&nbsp;could&nbsp;this&nbsp;be&nbsp;for&nbsp;your&nbsp;journey&nbsp;here&nbsp;in&nbsp;#Australia&nbsp;🇦🇺&nbsp;Expand&nbsp;your&nbsp;horizons&nbsp;this&nbsp;Easter&nbsp;with&nbsp;our&nbsp;top-notch&nbsp;migration&nbsp;&amp;&nbsp;education&nbsp;consultancy&nbsp;🔝&nbsp;</p><p></p><p>Your&nbsp;dream&nbsp;career&nbsp;or&nbsp;education&nbsp;is&nbsp;just&nbsp;a&nbsp;hop,&nbsp;skip,&nbsp;and&nbsp;jump&nbsp;away.&nbsp;So,&nbsp;why&nbsp;wait?&nbsp;🎓🌍&nbsp;Let&#39;s&nbsp;hatch&nbsp;your&nbsp;new&nbsp;beginnings&nbsp;with&nbsp;Code4x&nbsp;today!&nbsp;Connect&nbsp;with&nbsp;us&nbsp;and&nbsp;let&#39;s&nbsp;spring&nbsp;forward&nbsp;towards&nbsp;success,&nbsp;together.&nbsp;</p><p></p><p>#Code4x&nbsp;#EasterDay&nbsp;#EducationConsultancy&nbsp;#MigrationServices&nbsp;#AustralianLife&nbsp;#CareerGoals&nbsp;#StudentLifeAustralia&nbsp;#EducationAustralia&nbsp;#MigrationAustralia&nbsp;#YourFutureStartsHere&quot;</p><p></p><p>Note:&nbsp;Make&nbsp;sure&nbsp;the&nbsp;hashtags&nbsp;are&nbsp;relevant&nbsp;and&nbsp;suitable&nbsp;for&nbsp;&#39;LinkedIn&#39;&nbsp;platform.</p>	Posting Error: facebook	0		5		Easter Day 	Events		\N	Asia/Kolkata	f	gpt-4	https://code4x.dev/wp-content/uploads/2025/01/from-onboarding-to-offboarding-streamlining-hire-process-678e0f9759903.webp,	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
43	2025-05-06 11:28:00	2025-05-06 11:28:36.36717		Brand engagement	Linkedin	Professional	Professionals,Aspirants looking to study,Student	👀 Have you heard about the recent incident of a group making an illegal landing on an Australian beach? Even though it's concerning to hear about breaches in security, it reminds us of one crucial fact: The right processes matter. At Code4x, we ensure your migration journey and study opportunities are handled with the utmost professionalism. We help you navigate the complexities, so your Australia story doesn't start with an SOS in the sand, but with a high-fiving "G'day mate!" 🙌🇦🇺<br><br>Worried about the tricky processes? Drop us a message - we're here to help. Together, let's make your Aussie journey a successful one 🚀<br><br>#Code4x #MigrationConsultancy #EducationConsultation #AustralianImmigration #StudyinAustralia #Australia #ProperProcess #SecureJourney #BrandEngagement #ProfessionalService #StudentMigration #MigrationExperts	Posting Error: linkedin	0		5		Coalition attacks Labor over 'apparent illegal maritime arrival' on northern coastline	News Article		\N	Australia/Sydney	f	gpt-4		\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
44	2025-05-07 17:10:00	2025-05-06 11:43:10.967591		Brand engagement	Instagram	Professional	Professionals,Aspirants looking to study,Student	Considering a move, but worried about unfriendly immigration policies & rising costs? Look towards Australia 🇦🇺! At Code4x, we help illuminate your path to success with expert consultancy in migration & education. Don't let the uncertainty hold you back - our local experts are here to guide you through the smoothest possible journey. Step into a welcoming environment laden with opportunities in Australia. Start your Aussie adventure now with Code4x! 💼✈️<br><br>#Code4x #MigrationSolutions #EducationConsultancy #StudyInAustralia #MigrationHelp #AustraliaCalling #KickStartYourFuture #InternationalStudents #EducationGoals #YourAussieAdventure #QualifiedExpertsInAustralia #AUopportunities #PaveYourPath #AustraliaWelcomesYou #Don'tLetUncertaintyHoldYouBack	Posted	0		5		As US tourism drops, this Australian travel agency is facing a $100 million hit	News Article		\N	Asia/Kolkata	t	gpt-4	https://code4x.dev/wp-content/uploads/2025/01/from-onboarding-to-offboarding-streamlining-hire-process-678e0f9759903.webp,	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
46	2025-05-07 18:20:00	2025-05-06 12:51:36.218827		Brand engagement	Instagram	Engaging,Community focused	Aspirants looking to work	Happy Good Friday, Mates! 😃 Let's take a moment to reflect and be grateful 🙌 Remember, at Aussizz Group we're here to keep your migration and education journey smooth even when the road is a bit rocky. #FriendInAustralia #AussizzGroup #GoodFriday #Thankful #EducationInAustralia #MigrationExpert #WorkInAustralia #StudentLife #AustralianDream #Ozlife #StudyInAustralia #GratitudePost #StayMotivated #MigrationConsultant #AussizzSupport 🇦🇺🦘<br><br>Don't hold back—follow your Australian dream today! 🎓🌏👣	Posted	0		5		Good Friday	Events		\N	Australia/Sydney	f	gpt-4	https://code4x.dev/wp-content/uploads/2024/05/Generative-AI-Projects.png,	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
\.


--
-- Data for Name: template; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.template (template_id, template_title, template_content, template_params, created_date, added_by, chatgpt_model) FROM stdin;
2	Anniversary Post	<p>{{x}}&nbsp;Years&nbsp;Anniversary&nbsp;Post&nbsp;</p><p></p><p><span style="background-color: transparent; color: windowtext;">A&nbsp;heartfelt&nbsp;thank&nbsp;you&nbsp;to&nbsp;everyone&nbsp;who&nbsp;has&nbsp;been&nbsp;part&nbsp;of&nbsp;this&nbsp;incredible&nbsp;journey.&nbsp;</span></p><p><span style="background-color: transparent; color: windowtext;">Your&nbsp;trust,&nbsp;support,&nbsp;and&nbsp;belief&nbsp;in&nbsp;us&nbsp;have&nbsp;made&nbsp;every&nbsp;milestone&nbsp;special.&nbsp;</span></p><p><span style="background-color: transparent; color: windowtext;">Here’s&nbsp;to&nbsp;many&nbsp;more&nbsp;years&nbsp;of&nbsp;making&nbsp;a&nbsp;difference!&nbsp;🥂</span></p>	x	2025-03-30 16:28:18.888689	5	gpt-4
\.


--
-- Data for Name: template_posts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.template_posts (template_id, template_title, template_content, template_img, created, chatgpt_model, scheduled_date_time, time_zone, status, posted, template_platform, image_url, posting_for, facebook_image_url, facebook_image_upload, facebook_video_url, insta_image_url, insta_image_upload, insta_video_url, linkedin_image_url, linkedin_image_upload, linkedin_video_url, linkedin_docs, twitter_image_url, twitter_image_upload, twitter_video_url, facebook_content, twitter_content, insta_content, linkedin_content, api_group_ids) FROM stdin;
9	Anniversary Post	🎉🎆✨ Join us for a Magnificent Fiesta - Celebrating the marvelous milestone of 9 Illuminating Years! 🎇🌟🥳<br><br>We are immensely grateful to express our profound appreciation to each soulful connection we have fostered on this journey. Along this roller-coaster of highs and unexpected dips, your unwavering faith and consistent encouragement have been the beacon of light guiding us towards triumph extraordinary. <br><br>Our collective voyage wouldn't be as captivating without your loyal trust, your unwavering belief in our shared vision, and your fiercely robust support. It’s through our unity that we've embarked on a monumental epic, mirroring the power of togetherness.<br><br>Let's ignite the spirit of fervor for the ensuing adventurous chapters! May we persistently challenge the boundaries, ascend new pinnacles of success, and craft a promising tomorrow side by side. Here's to countless more eons of collective victories and unprecedented accomplishments. Bless us with your presence in this warm, heartfelt tribute! 🥂🎊✨🍾<br><br>Each word spun here resonates with the purest form of gratitude and the recognition of our mutual achievement. Remember, we are writing this grand saga together! Each of you is a valuable piece of this fantastically woven tapestry. 💫🌟🙏🌈	generated_img_ec73f2eb95894c16b601c6f8529867a7.png	2025-04-09 11:50:57.18956	gpt-4	2025-04-09 11:52:00	Australia/Sydney	Save Draft	f	Facebook	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
\.


--
-- Name: api_cred_parameter_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.api_cred_parameter_id_seq', 18, true);


--
-- Name: api_groups_api_groups_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.api_groups_api_groups_id_seq', 2, true);


--
-- Name: api_manage_api_manage_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.api_manage_api_manage_id_seq', 4, true);


--
-- Name: aus_users_user_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.aus_users_user_id_seq', 31, true);


--
-- Name: client_data_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.client_data_id_seq', 1, false);


--
-- Name: error_logs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.error_logs_id_seq', 156, true);


--
-- Name: events_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.events_id_seq', 18, true);


--
-- Name: logs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.logs_id_seq', 493, true);


--
-- Name: news_items_newsid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.news_items_newsid_seq', 1, false);


--
-- Name: parameter_paraid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.parameter_paraid_seq', 592, true);


--
-- Name: posts_postid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.posts_postid_seq', 46, true);


--
-- Name: template_posts_template_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.template_posts_template_id_seq', 10, true);


--
-- Name: template_template_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.template_template_id_seq', 5, true);


--
-- Name: SequelizeMeta SequelizeMeta_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."SequelizeMeta"
    ADD CONSTRAINT "SequelizeMeta_pkey" PRIMARY KEY (name);


--
-- Name: api_cred api_cred_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.api_cred
    ADD CONSTRAINT api_cred_pkey PRIMARY KEY (parameter_id);


--
-- Name: api_groups api_groups_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.api_groups
    ADD CONSTRAINT api_groups_pkey PRIMARY KEY (api_groups_id);


--
-- Name: api_manage api_manage_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.api_manage
    ADD CONSTRAINT api_manage_pkey PRIMARY KEY (api_manage_id);


--
-- Name: aus_users aus_users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.aus_users
    ADD CONSTRAINT aus_users_email_key UNIQUE (email);


--
-- Name: aus_users aus_users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.aus_users
    ADD CONSTRAINT aus_users_pkey PRIMARY KEY (user_id);


--
-- Name: client_data client_data_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.client_data
    ADD CONSTRAINT client_data_pkey PRIMARY KEY (id);


--
-- Name: error_logs error_logs_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.error_logs
    ADD CONSTRAINT error_logs_pkey PRIMARY KEY (id);


--
-- Name: events events_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_pkey PRIMARY KEY (id);


--
-- Name: logs logs_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.logs
    ADD CONSTRAINT logs_pkey PRIMARY KEY (id);


--
-- Name: news_items news_items_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.news_items
    ADD CONSTRAINT news_items_pkey PRIMARY KEY (newsid);


--
-- Name: parameter parameter_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.parameter
    ADD CONSTRAINT parameter_pkey PRIMARY KEY (paraid);


--
-- Name: posts posts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.posts
    ADD CONSTRAINT posts_pkey PRIMARY KEY (postid);


--
-- Name: template template_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.template
    ADD CONSTRAINT template_pkey PRIMARY KEY (template_id);


--
-- Name: template_posts template_posts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.template_posts
    ADD CONSTRAINT template_posts_pkey PRIMARY KEY (template_id);


--
-- Name: ix_client_data_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_client_data_id ON public.client_data USING btree (id);


--
-- Name: ix_error_logs_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_error_logs_id ON public.error_logs USING btree (id);


--
-- Name: aus_users aus_users_manager_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.aus_users
    ADD CONSTRAINT aus_users_manager_id_fkey FOREIGN KEY (manager_id) REFERENCES public.aus_users(user_id);


--
-- PostgreSQL database dump complete
--

