--
-- PostgreSQL database dump
--

-- Dumped from database version 17.4
-- Dumped by pg_dump version 17.4

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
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
-- Name: apartment_layouts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.apartment_layouts (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    model_url character varying(255) NOT NULL,
    room_count integer NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.apartment_layouts OWNER TO postgres;

--
-- Name: apartment_layouts_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.apartment_layouts_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.apartment_layouts_id_seq OWNER TO postgres;

--
-- Name: apartment_layouts_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.apartment_layouts_id_seq OWNED BY public.apartment_layouts.id;


--
-- Name: furniture; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.furniture (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    default_material_id integer,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    model_url character varying(255) NOT NULL,
    is_default boolean DEFAULT false,
    user_id integer
);


ALTER TABLE public.furniture OWNER TO postgres;

--
-- Name: furniture_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.furniture_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.furniture_id_seq OWNER TO postgres;

--
-- Name: furniture_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.furniture_id_seq OWNED BY public.furniture.id;


--
-- Name: materials; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.materials (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    color character varying(7) DEFAULT '#FFFFFF'::character varying,
    texture_url character varying(255),
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.materials OWNER TO postgres;

--
-- Name: materials_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.materials_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.materials_id_seq OWNER TO postgres;

--
-- Name: materials_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.materials_id_seq OWNED BY public.materials.id;


--
-- Name: project_objects; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.project_objects (
    id integer NOT NULL,
    project_id integer NOT NULL,
    furniture_id integer NOT NULL,
    "position" jsonb DEFAULT '{"x": 0, "y": 0, "z": 0}'::jsonb,
    rotation jsonb DEFAULT '{"x": 0, "y": 0, "z": 0}'::jsonb,
    material_id integer,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    scale jsonb DEFAULT '{"x": 1, "y": 1, "z": 1}'::jsonb
);


ALTER TABLE public.project_objects OWNER TO postgres;

--
-- Name: project_objects_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.project_objects_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.project_objects_id_seq OWNER TO postgres;

--
-- Name: project_objects_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.project_objects_id_seq OWNED BY public.project_objects.id;


--
-- Name: projects; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.projects (
    id integer NOT NULL,
    user_id integer NOT NULL,
    name character varying(100) NOT NULL,
    data jsonb DEFAULT '{}'::jsonb,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    room_count integer DEFAULT 1 NOT NULL,
    layout_id integer
);


ALTER TABLE public.projects OWNER TO postgres;

--
-- Name: projects_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.projects_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.projects_id_seq OWNER TO postgres;

--
-- Name: projects_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.projects_id_seq OWNED BY public.projects.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    email character varying(255) NOT NULL,
    password character varying(255) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: apartment_layouts id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.apartment_layouts ALTER COLUMN id SET DEFAULT nextval('public.apartment_layouts_id_seq'::regclass);


--
-- Name: furniture id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.furniture ALTER COLUMN id SET DEFAULT nextval('public.furniture_id_seq'::regclass);


--
-- Name: materials id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.materials ALTER COLUMN id SET DEFAULT nextval('public.materials_id_seq'::regclass);


--
-- Name: project_objects id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.project_objects ALTER COLUMN id SET DEFAULT nextval('public.project_objects_id_seq'::regclass);


--
-- Name: projects id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.projects ALTER COLUMN id SET DEFAULT nextval('public.projects_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: apartment_layouts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.apartment_layouts (id, name, model_url, room_count, created_at) FROM stdin;
1	2-Room Apartment	https://storage.googleapis.com/room-design-glb-assets/layouts/apartment_layout1.glb	2	2025-05-05 18:30:10.84735
\.


--
-- Data for Name: furniture; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.furniture (id, name, default_material_id, created_at, model_url, is_default, user_id) FROM stdin;
11	sofa_001	\N	2025-04-29 17:32:32.368165		f	\N
2	Bathroom Item 01	\N	2025-04-28 18:16:53.693599	https://storage.googleapis.com/room-design-glb-assets/bathroom_item_001.glb	t	\N
3	Bed 01	\N	2025-04-28 18:16:53.693599	https://storage.googleapis.com/room-design-glb-assets/bed_001.glb	t	\N
4	Box 01	\N	2025-04-28 18:16:53.693599	https://storage.googleapis.com/room-design-glb-assets/box_001.glb	t	\N
5	Camera 01	\N	2025-04-28 18:16:53.693599	https://storage.googleapis.com/room-design-glb-assets/camera_001.glb	t	\N
6	Closet 01	\N	2025-04-28 18:16:53.693599	https://storage.googleapis.com/room-design-glb-assets/closet_001.glb	t	\N
7	Closet 02	\N	2025-04-28 18:16:53.693599	https://storage.googleapis.com/room-design-glb-assets/closet_002.glb	t	\N
8	Test Cube	\N	2025-04-28 19:08:14.273068	https://storage.cloud.google.com/room-design-glb-assets/Untitled.glb	t	\N
9	Test Cube 2	\N	2025-04-28 19:09:51.527916	https://storage.googleapis.com/room-design-glb-assets/Untitled.glb	t	\N
1	Air Hockey 01	\N	2025-04-28 18:16:53.693599	https://storage.googleapis.com/room-design-glb-assets/air_hockey_001.glb	t	\N
15	Coffee Machine	\N	2025-05-02 16:44:02.59159	https://storage.googleapis.com/room-design-glb-assets/1746193441977-coffee_machine_001.glb	f	3
20	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/clothes_001.glb	t	\N
21	Clothes 02	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/clothes_002.glb	t	\N
22	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/coffee_machine_001.glb	t	\N
23	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/coffee_table_001.glb	t	\N
24	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/dish_001.glb	t	\N
25	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/dish_002.glb	t	\N
26	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/door_001.glb	t	\N
27	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/door_frame_001.glb	t	\N
28	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/dresser_01.glb	t	\N
29	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/drink_001.glb	t	\N
30	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/drink_002.glb	t	\N
31	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/dumbbell_001.glb	t	\N
32	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/dumbbell_002.glb	t	\N
33	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/flower_001.glb	t	\N
34	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/fridge_001.glb	t	\N
35	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/ketchup_001.glb	t	\N
36	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/kitchen_chair_001.glb	t	\N
37	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/kitchen_table_001.glb	t	\N
38	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/lamp_001.glb	t	\N
39	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/lamp_002.glb	t	\N
40	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/lounge_chair_001.glb	t	\N
41	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/microwave_oven_001.glb	t	\N
42	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/musical_instrument_001.glb	t	\N
43	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/office_table_001.glb	t	\N
44	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/scratching_post_001.glb	t	\N
45	Clothes 01	\N	2025-06-07 03:24:00	https://storage.googleapis.com/room-design-glb-assets/sofa_001.glb	t	\N
\.


--
-- Data for Name: materials; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.materials (id, name, color, texture_url, created_at) FROM stdin;
\.


--
-- Data for Name: project_objects; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.project_objects (id, project_id, furniture_id, "position", rotation, material_id, created_at, scale) FROM stdin;
45	16	2	{"x": 0, "y": 0, "z": 1.5801515698520403}	{"x": 0, "y": 0, "z": 0}	\N	2025-05-12 15:07:27.059192	1
46	17	2	{"x": -1.1347761285947342, "y": 0.5, "z": 1.7629169675638732}	{"x": 0, "y": 0, "z": 0}	\N	2025-05-12 17:27:00.941428	1
48	18	3	{"x": 0, "y": 0.5, "z": -1.2575950225634314}	{"x": 0, "y": 0, "z": 0}	\N	2025-05-12 19:27:30.795375	1
47	18	3	{"x": 0, "y": 0, "z": -1.2417820365241548}	{"x": 0, "y": 0, "z": 0}	\N	2025-05-12 18:04:03.381272	1
\.


--
-- Data for Name: projects; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.projects (id, user_id, name, data, created_at, updated_at, room_count, layout_id) FROM stdin;
16	1		{"wallColor": "#ffffff"}	2025-05-12 13:38:49.054579	2025-05-12 17:03:47.590501	1	1
17	1	1	{"wallColor": "#97cacc"}	2025-05-12 14:30:42.239629	2025-05-12 18:03:23.519236	1	1
18	1	1	{"wallColor": "#ffffff"}	2025-05-12 15:02:46.564244	2025-05-12 19:55:39.450123	1	1
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, email, password, created_at) FROM stdin;
1	stasikuzumaki@gmail.com	$2b$10$vWFvhFLmzRffb3M1.A3XleSs15.1QcwzgEXN6ULQgrEmODFVXwAFG	2025-04-08 20:07:30.898704
2	stasikuzumaki2@gmail.com	$2b$10$y/pCTofk9MNEpttToBmaWO9nVfsJSyf041QVAFabzl4RAf73rgSk2	2025-04-08 20:07:47.243914
3	test@example.com	$2b$10$IYryNF9.Ll9oXarCLU0DKej1o8CgeuO8xlc6S9JjX3qn7GzBBUUz2	2025-04-08 20:10:04.156957
4	elexlex	$2b$10$6w8VelhwJrm1gaX9GOzggesGvQTcS/d3Q6ujktdvK2d2oI63EMpeK	2025-04-08 20:15:18.397075
5	pawa	$2b$10$j.VajpjJVq/ROowrrmpzgODycW1TZXKDwXB0Aknuw0EMF8VfGF02q	2025-04-26 14:36:36.902676
9	stasikuz1umaki@gmail.com	$2b$10$UwhQt.FJSHJDS0ItXqSgL.0mMtt/qox4Na53zJv4xJbSKp.33aXze	2025-05-12 18:22:55.052029
\.


--
-- Name: apartment_layouts_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.apartment_layouts_id_seq', 1, true);


--
-- Name: furniture_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.furniture_id_seq', 45, true);


--
-- Name: materials_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.materials_id_seq', 1, false);


--
-- Name: project_objects_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.project_objects_id_seq', 53, true);


--
-- Name: projects_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.projects_id_seq', 18, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 10, true);


--
-- Name: apartment_layouts apartment_layouts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.apartment_layouts
    ADD CONSTRAINT apartment_layouts_pkey PRIMARY KEY (id);


--
-- Name: furniture furniture_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.furniture
    ADD CONSTRAINT furniture_pkey PRIMARY KEY (id);


--
-- Name: materials materials_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.materials
    ADD CONSTRAINT materials_pkey PRIMARY KEY (id);


--
-- Name: project_objects project_objects_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.project_objects
    ADD CONSTRAINT project_objects_pkey PRIMARY KEY (id);


--
-- Name: projects projects_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_pkey PRIMARY KEY (id);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: furniture furniture_default_material_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.furniture
    ADD CONSTRAINT furniture_default_material_id_fkey FOREIGN KEY (default_material_id) REFERENCES public.materials(id);


--
-- Name: furniture furniture_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.furniture
    ADD CONSTRAINT furniture_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: project_objects project_objects_furniture_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.project_objects
    ADD CONSTRAINT project_objects_furniture_id_fkey FOREIGN KEY (furniture_id) REFERENCES public.furniture(id);


--
-- Name: project_objects project_objects_material_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.project_objects
    ADD CONSTRAINT project_objects_material_id_fkey FOREIGN KEY (material_id) REFERENCES public.materials(id);


--
-- Name: project_objects project_objects_project_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.project_objects
    ADD CONSTRAINT project_objects_project_id_fkey FOREIGN KEY (project_id) REFERENCES public.projects(id) ON DELETE CASCADE;


--
-- Name: projects projects_layout_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_layout_id_fkey FOREIGN KEY (layout_id) REFERENCES public.apartment_layouts(id);


--
-- Name: projects projects_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

