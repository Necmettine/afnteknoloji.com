import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('tr', 'en');
  CREATE TYPE "public"."enum_pages_blocks_general_news_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum_pages_blocks_home_best_sellers_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum_pages_blocks_home_franchising_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum_pages_blocks_home_story_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum_pages_blocks_home_visit_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum_pages_blocks_about_us_features_cards_style" AS ENUM('primary', 'dark', 'light');
  CREATE TYPE "public"."enum_pages_blocks_videos_youtube_channel_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum_pages_blocks_videos_video_list_items_type" AS ENUM('youtube', 'video');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_general_news_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum__pages_v_blocks_home_best_sellers_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum__pages_v_blocks_home_franchising_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum__pages_v_blocks_home_story_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum__pages_v_blocks_home_visit_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum__pages_v_blocks_about_us_features_cards_style" AS ENUM('primary', 'dark', 'light');
  CREATE TYPE "public"."enum__pages_v_blocks_videos_youtube_channel_button_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum__pages_v_blocks_videos_video_list_items_type" AS ENUM('youtube', 'video');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('tr', 'en');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('tr', 'en');
  CREATE TYPE "public"."enum_categories_type" AS ENUM('post', 'certificate');
  CREATE TYPE "public"."enum_product_variants_type" AS ENUM('tray', 'kilogram', 'piece');
  CREATE TYPE "public"."enum_orders_activity_from_status" AS ENUM('new', 'confirmed', 'forwarded', 'cancelled');
  CREATE TYPE "public"."enum_orders_activity_to_status" AS ENUM('new', 'confirmed', 'forwarded', 'cancelled');
  CREATE TYPE "public"."enum_orders_status" AS ENUM('new', 'confirmed', 'forwarded', 'cancelled');
  CREATE TYPE "public"."enum_forms_fields_type" AS ENUM('text', 'email', 'phone', 'textarea', 'number', 'select', 'checkbox', 'file', 'country', 'province', 'district', 'position');
  CREATE TYPE "public"."enum_forms_fields_width" AS ENUM('full', 'half');
  CREATE TYPE "public"."enum_forms_fields_show_when_operator" AS ENUM('equals', 'not_equals');
  CREATE TYPE "public"."enum_form_submissions_status" AS ENUM('new', 'read', 'archived');
  CREATE TYPE "public"."enum_users_roles" AS ENUM('admin', 'editor', 'orders');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_redirects_type" AS ENUM('301', '302');
  CREATE TYPE "public"."enum_payload_folders_folder_type" AS ENUM('media');
  CREATE TYPE "public"."enum_settings_social_accounts_platform" AS ENUM('instagram', 'facebook', 'twitter-x', 'youtube', 'linkedin', 'tiktok', 'whatsapp');
  CREATE TYPE "public"."enum_settings_cookie_privacy_policy_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum_settings_cookie_cookie_policy_target" AS ENUM('_self', '_blank');
  CREATE TABLE "pages_blocks_general_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"animated_line" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_general_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_general_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_general_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "pages_blocks_general_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_general_news" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"title_highlight" varchar,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum_pages_blocks_general_news_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_general_post_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_general_certificate_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_hero_slider_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"mobile_media_id" integer,
  	"title" varchar,
  	"subtitle" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_home_hero_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"eyebrow_highlight" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_best_sellers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum_pages_blocks_home_best_sellers_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_franchising" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title_highlight" varchar,
  	"title" varchar,
  	"title_underline" varchar,
  	"description" varchar,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum_pages_blocks_home_franchising_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_story_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_home_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum_pages_blocks_home_story_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_visit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"title" varchar,
  	"subtitle" varchar,
  	"content" jsonb,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum_pages_blocks_home_visit_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_dealers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_us_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_us_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"video_id" integer,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_us_features_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"style" "enum_pages_blocks_about_us_features_cards_style" DEFAULT 'primary',
  	"text" varchar,
  	"icon_id" integer
  );
  
  CREATE TABLE "pages_blocks_about_us_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_us_vision" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"vision_title" varchar,
  	"vision_text" varchar,
  	"mission_title" varchar,
  	"mission_text" varchar,
  	"quote_highlight" varchar,
  	"quote_text" varchar,
  	"quote_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_us_history_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"video_id" integer
  );
  
  CREATE TABLE "pages_blocks_about_us_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_franchising_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"pinned_image_id" integer,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_franchising_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_franchising_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_franchising_application_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"form_id_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_franchising_concept_slider_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_franchising_concept_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_career_positions_positions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_career_positions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"form_id_id" integer,
  	"form_title" varchar,
  	"form_text" varchar,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_main" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"form_eyebrow" varchar,
  	"form_title" varchar,
  	"form_id_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_nutrition_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"is_heading" boolean DEFAULT false,
  	"label" jsonb,
  	"value" jsonb
  );
  
  CREATE TABLE "nutrition_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "nutrition" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pastry_order_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"icon_id" integer
  );
  
  CREATE TABLE "pages_blocks_pastry_order_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pastry_order_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"corporate_title" varchar,
  	"corporate_text" varchar,
  	"corporate_form_id_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pastry_break_hero_catalogs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta" varchar,
  	"cover_id" integer,
  	"file_id" integer
  );
  
  CREATE TABLE "pages_blocks_pastry_break_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pastry_break_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"eyebrow" varchar,
  	"content" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pastry_break_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pastry_break_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pastry_break_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"text" varchar,
  	"post_handle" varchar,
  	"post_likes" varchar,
  	"post_caption" varchar,
  	"post_time" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "facilities_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"soon" boolean DEFAULT false,
  	"address" varchar,
  	"directions_url" varchar,
  	"image_id" integer,
  	"thumbnail_id" integer,
  	"popup_title" varchar,
  	"popup_text" varchar,
  	"popup_image_id" integer
  );
  
  CREATE TABLE "facilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_videos_youtube_channel_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_videos_youtube_channel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"label" varchar,
  	"channel" varchar,
  	"description" varchar,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum_pages_blocks_videos_youtube_channel_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_videos_video_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_pages_blocks_videos_video_list_items_type" DEFAULT 'youtube',
  	"url" varchar,
  	"video_id" integer,
  	"cover_id" integer,
  	"title" varchar,
  	"views" varchar
  );
  
  CREATE TABLE "pages_blocks_videos_video_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"parent_id" integer,
  	"placeholder" varchar,
  	"published_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"slug" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"categories_id" integer,
  	"products_id" integer,
  	"media_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_general_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"animated_line" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_general_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_general_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_general_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_general_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_general_news" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"title_highlight" varchar,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum__pages_v_blocks_general_news_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_general_post_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_general_certificate_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_hero_slider_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"mobile_media_id" integer,
  	"title" varchar,
  	"subtitle" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_hero_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"eyebrow" varchar,
  	"eyebrow_highlight" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_best_sellers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum__pages_v_blocks_home_best_sellers_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_franchising" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title_highlight" varchar,
  	"title" varchar,
  	"title_underline" varchar,
  	"description" varchar,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum__pages_v_blocks_home_franchising_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_story_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum__pages_v_blocks_home_story_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_visit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"title" varchar,
  	"subtitle" varchar,
  	"content" jsonb,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum__pages_v_blocks_home_visit_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_dealers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_us_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_us_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"video_id" integer,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_us_features_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"style" "enum__pages_v_blocks_about_us_features_cards_style" DEFAULT 'primary',
  	"text" varchar,
  	"icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_us_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_us_vision" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"vision_title" varchar,
  	"vision_text" varchar,
  	"mission_title" varchar,
  	"mission_text" varchar,
  	"quote_highlight" varchar,
  	"quote_text" varchar,
  	"quote_image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_us_history_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"video_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_us_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_franchising_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"pinned_image_id" integer,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_franchising_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_franchising_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_franchising_application_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"form_id_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_franchising_concept_slider_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_franchising_concept_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_career_positions_positions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_career_positions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"form_id_id" integer,
  	"form_title" varchar,
  	"form_text" varchar,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_main" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"form_eyebrow" varchar,
  	"form_title" varchar,
  	"form_id_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_nutrition_rows_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"is_heading" boolean DEFAULT false,
  	"label" jsonb,
  	"value" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_nutrition_v_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_nutrition_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pastry_order_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pastry_order_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pastry_order_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"corporate_title" varchar,
  	"corporate_text" varchar,
  	"corporate_form_id_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pastry_break_hero_catalogs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta" varchar,
  	"cover_id" integer,
  	"file_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pastry_break_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pastry_break_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"eyebrow" varchar,
  	"content" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pastry_break_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pastry_break_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"video_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pastry_break_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"text" varchar,
  	"post_handle" varchar,
  	"post_likes" varchar,
  	"post_caption" varchar,
  	"post_time" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_facilities_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"soon" boolean DEFAULT false,
  	"address" varchar,
  	"directions_url" varchar,
  	"image_id" integer,
  	"thumbnail_id" integer,
  	"popup_title" varchar,
  	"popup_text" varchar,
  	"popup_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_facilities_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_videos_youtube_channel_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_videos_youtube_channel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"label" varchar,
  	"channel" varchar,
  	"description" varchar,
  	"button_enabled" boolean DEFAULT true,
  	"button_target" "enum__pages_v_blocks_videos_youtube_channel_button_target" DEFAULT '_self',
  	"button_text" varchar,
  	"button_action" varchar DEFAULT '#',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_videos_video_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__pages_v_blocks_videos_video_list_items_type" DEFAULT 'youtube',
  	"url" varchar,
  	"video_id" integer,
  	"cover_id" integer,
  	"title" varchar,
  	"views" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_videos_video_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_parent_id" integer,
  	"version_placeholder" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pages_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"categories_id" integer,
  	"products_id" integer,
  	"media_id" integer
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cover_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"slug" varchar,
  	"body" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_cover_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__posts_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_body" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"type" "enum_categories_type" NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "categories_locales" (
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_objectkey" varchar,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumb_url" varchar,
  	"sizes_thumb_width" numeric,
  	"sizes_thumb_height" numeric,
  	"sizes_thumb_mime_type" varchar,
  	"sizes_thumb_filesize" numeric,
  	"sizes_thumb_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_wide_url" varchar,
  	"sizes_wide_width" numeric,
  	"sizes_wide_height" numeric,
  	"sizes_wide_mime_type" varchar,
  	"sizes_wide_filesize" numeric,
  	"sizes_wide_filename" varchar
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"image_id" integer,
  	"is_best_seller" boolean DEFAULT false,
  	"is_active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "products_locales" (
  	"name" varchar NOT NULL,
  	"slug" varchar,
  	"badge" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "product_variants" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"product_id" integer NOT NULL,
  	"label" varchar,
  	"type" "enum_product_variants_type" NOT NULL,
  	"weight" numeric,
  	"trays" numeric,
  	"pieces" numeric,
  	"slices" varchar,
  	"people" varchar,
  	"price" numeric NOT NULL,
  	"deposit" numeric,
  	"image_id" integer,
  	"is_active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "dealers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar NOT NULL,
  	"phone" varchar,
  	"email" varchar,
  	"province" varchar NOT NULL,
  	"district" varchar,
  	"address" varchar,
  	"latitude" numeric NOT NULL,
  	"longitude" numeric NOT NULL,
  	"image_id" integer,
  	"is_active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "certificates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"image_id" integer,
  	"file_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "certificates_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "certificates_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer
  );
  
  CREATE TABLE "orders_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant_id" integer,
  	"product_name" varchar NOT NULL,
  	"variant_label" varchar NOT NULL,
  	"portion" varchar,
  	"unit_price" numeric NOT NULL,
  	"deposit" numeric DEFAULT 0,
  	"quantity" numeric NOT NULL,
  	"total" numeric NOT NULL
  );
  
  CREATE TABLE "orders_activity" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"from_status" "enum_orders_activity_from_status",
  	"to_status" "enum_orders_activity_to_status",
  	"user_id" integer,
  	"at" timestamp(3) with time zone,
  	"reason" varchar
  );
  
  CREATE TABLE "orders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"status" "enum_orders_status" DEFAULT 'new' NOT NULL,
  	"status_reason" varchar,
  	"name" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"address" varchar NOT NULL,
  	"province" varchar NOT NULL,
  	"district" varchar NOT NULL,
  	"message" varchar,
  	"consent" boolean DEFAULT false,
  	"dealer_id" integer,
  	"dealer_name" varchar NOT NULL,
  	"subtotal" numeric NOT NULL,
  	"deposit_total" numeric DEFAULT 0,
  	"total" numeric NOT NULL,
  	"locale" varchar,
  	"url" varchar,
  	"ip" varchar,
  	"user_agent" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "forms_fields_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "forms_fields_options_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"type" "enum_forms_fields_type" NOT NULL,
  	"width" "enum_forms_fields_width" DEFAULT 'full',
  	"required" boolean,
  	"multiple" boolean,
  	"show_when_field" varchar,
  	"show_when_operator" "enum_forms_fields_show_when_operator" DEFAULT 'equals',
  	"show_when_value" varchar
  );
  
  CREATE TABLE "forms_fields_locales" (
  	"label" varchar,
  	"placeholder" varchar,
  	"help" varchar,
  	"consent_link_text" varchar,
  	"consent_content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"key" varchar NOT NULL,
  	"thank_you_enabled" boolean DEFAULT true,
  	"is_active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "forms_locales" (
  	"submit_label" varchar,
  	"success_title" varchar,
  	"success_message" varchar,
  	"notify_subject" varchar,
  	"thank_you_subject" varchar,
  	"thank_you_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "forms_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"form_id" integer,
  	"form_name" varchar,
  	"status" "enum_form_submissions_status" DEFAULT 'new',
  	"entries" jsonb,
  	"locale" varchar,
  	"url" varchar,
  	"ip" varchar,
  	"user_agent" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_submissions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"private_files_id" integer
  );
  
  CREATE TABLE "private_files" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"prefix" varchar DEFAULT 'private',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "subscribers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"unsubscribe_token" varchar NOT NULL,
  	"unsubscribed_at" timestamp(3) with time zone,
  	"fields" jsonb,
  	"locale" varchar,
  	"url" varchar,
  	"ip" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"type" "enum_redirects_type" NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_folders_folder_type" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_payload_folders_folder_type",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload_folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"categories_id" integer,
  	"media_id" integer,
  	"products_id" integer,
  	"product_variants_id" integer,
  	"dealers_id" integer,
  	"certificates_id" integer,
  	"orders_id" integer,
  	"forms_id" integer,
  	"form_submissions_id" integer,
  	"private_files_id" integer,
  	"subscribers_id" integer,
  	"users_id" integer,
  	"redirects_id" integer,
  	"payload_folders_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "menus_header_left_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean
  );
  
  CREATE TABLE "menus_header_left" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean
  );
  
  CREATE TABLE "menus_header_right_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean
  );
  
  CREATE TABLE "menus_header_right" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean
  );
  
  CREATE TABLE "menus_footer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean
  );
  
  CREATE TABLE "menus_law" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean
  );
  
  CREATE TABLE "menus" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "settings_social_accounts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_settings_social_accounts_platform",
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"general_logo_id" integer,
  	"general_favicon_id" integer,
  	"general_default_image_id" integer,
  	"general_phone" varchar,
  	"general_email" varchar,
  	"general_address" varchar,
  	"general_maps_url" varchar,
  	"general_map_latitude" numeric,
  	"general_map_longitude" numeric,
  	"general_campaign_enabled" boolean,
  	"general_campaign_ends_at" timestamp(3) with time zone,
  	"seo_title_before" boolean,
  	"seo_og_image_id" integer,
  	"seo_twitter_card" varchar DEFAULT 'summary_large_image',
  	"seo_twitter_site" varchar,
  	"seo_schema_type" varchar DEFAULT 'WebPage',
  	"seo_robots_txt" varchar,
  	"scripts_head" varchar,
  	"scripts_body" varchar,
  	"scripts_footer" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "settings_locales" (
  	"general_footer_phone_label" varchar,
  	"general_footer_email_label" varchar,
  	"general_footer_address_label" varchar,
  	"general_footer_contact_eyebrow" varchar,
  	"general_footer_contact_title" varchar,
  	"general_footer_contact_highlight" varchar,
  	"general_campaign_badge" varchar,
  	"general_campaign_title" varchar,
  	"general_campaign_offer" varchar,
  	"general_campaign_end_text" varchar,
  	"general_subscribe_notice" jsonb,
  	"seo_title" varchar,
  	"seo_separator" varchar DEFAULT '-',
  	"seo_description" varchar,
  	"cookie_title" varchar,
  	"cookie_description" varchar,
  	"cookie_privacy_policy_enabled" boolean DEFAULT true,
  	"cookie_privacy_policy_target" "enum_settings_cookie_privacy_policy_target" DEFAULT '_self' NOT NULL,
  	"cookie_privacy_policy_text" varchar,
  	"cookie_privacy_policy_action" varchar DEFAULT '#',
  	"cookie_cookie_policy_enabled" boolean DEFAULT true,
  	"cookie_cookie_policy_target" "enum_settings_cookie_cookie_policy_target" DEFAULT '_self' NOT NULL,
  	"cookie_cookie_policy_text" varchar,
  	"cookie_cookie_policy_action" varchar DEFAULT '#',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "settings_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar,
  	"locale" "_locales"
  );
  
  ALTER TABLE "pages_blocks_general_page_hero" ADD CONSTRAINT "pages_blocks_general_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_general_rich_text" ADD CONSTRAINT "pages_blocks_general_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_general_image" ADD CONSTRAINT "pages_blocks_general_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_general_image" ADD CONSTRAINT "pages_blocks_general_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_general_faq_items" ADD CONSTRAINT "pages_blocks_general_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_general_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_general_faq" ADD CONSTRAINT "pages_blocks_general_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_general_news" ADD CONSTRAINT "pages_blocks_general_news_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_general_post_list" ADD CONSTRAINT "pages_blocks_general_post_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_general_certificate_list" ADD CONSTRAINT "pages_blocks_general_certificate_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero_slider_slides" ADD CONSTRAINT "pages_blocks_home_hero_slider_slides_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero_slider_slides" ADD CONSTRAINT "pages_blocks_home_hero_slider_slides_mobile_media_id_media_id_fk" FOREIGN KEY ("mobile_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero_slider_slides" ADD CONSTRAINT "pages_blocks_home_hero_slider_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_hero_slider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero_slider" ADD CONSTRAINT "pages_blocks_home_hero_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_best_sellers" ADD CONSTRAINT "pages_blocks_home_best_sellers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_franchising" ADD CONSTRAINT "pages_blocks_home_franchising_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_story_slides" ADD CONSTRAINT "pages_blocks_home_story_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_story_slides" ADD CONSTRAINT "pages_blocks_home_story_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_story" ADD CONSTRAINT "pages_blocks_home_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_visit" ADD CONSTRAINT "pages_blocks_home_visit_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_visit" ADD CONSTRAINT "pages_blocks_home_visit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_dealers" ADD CONSTRAINT "pages_blocks_home_dealers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_video" ADD CONSTRAINT "pages_blocks_about_us_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_video" ADD CONSTRAINT "pages_blocks_about_us_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_story" ADD CONSTRAINT "pages_blocks_about_us_story_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_story" ADD CONSTRAINT "pages_blocks_about_us_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_features_cards" ADD CONSTRAINT "pages_blocks_about_us_features_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_features_cards" ADD CONSTRAINT "pages_blocks_about_us_features_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_us_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_features" ADD CONSTRAINT "pages_blocks_about_us_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_vision" ADD CONSTRAINT "pages_blocks_about_us_vision_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_vision" ADD CONSTRAINT "pages_blocks_about_us_vision_quote_image_id_media_id_fk" FOREIGN KEY ("quote_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_vision" ADD CONSTRAINT "pages_blocks_about_us_vision_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_history_items" ADD CONSTRAINT "pages_blocks_about_us_history_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_history_items" ADD CONSTRAINT "pages_blocks_about_us_history_items_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_history_items" ADD CONSTRAINT "pages_blocks_about_us_history_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_us_history"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_us_history" ADD CONSTRAINT "pages_blocks_about_us_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_franchising_intro" ADD CONSTRAINT "pages_blocks_franchising_intro_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_franchising_intro" ADD CONSTRAINT "pages_blocks_franchising_intro_pinned_image_id_media_id_fk" FOREIGN KEY ("pinned_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_franchising_intro" ADD CONSTRAINT "pages_blocks_franchising_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_franchising_process_steps" ADD CONSTRAINT "pages_blocks_franchising_process_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_franchising_process_steps" ADD CONSTRAINT "pages_blocks_franchising_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_franchising_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_franchising_process" ADD CONSTRAINT "pages_blocks_franchising_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_franchising_application_form" ADD CONSTRAINT "pages_blocks_franchising_application_form_form_id_id_forms_id_fk" FOREIGN KEY ("form_id_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_franchising_application_form" ADD CONSTRAINT "pages_blocks_franchising_application_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_franchising_concept_slider_slides" ADD CONSTRAINT "pages_blocks_franchising_concept_slider_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_franchising_concept_slider_slides" ADD CONSTRAINT "pages_blocks_franchising_concept_slider_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_franchising_concept_slider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_franchising_concept_slider" ADD CONSTRAINT "pages_blocks_franchising_concept_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_career_positions_positions" ADD CONSTRAINT "pages_blocks_career_positions_positions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_career_positions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_career_positions" ADD CONSTRAINT "pages_blocks_career_positions_form_id_id_forms_id_fk" FOREIGN KEY ("form_id_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_career_positions" ADD CONSTRAINT "pages_blocks_career_positions_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_career_positions" ADD CONSTRAINT "pages_blocks_career_positions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_main" ADD CONSTRAINT "pages_blocks_contact_main_form_id_id_forms_id_fk" FOREIGN KEY ("form_id_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_main" ADD CONSTRAINT "pages_blocks_contact_main_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_nutrition_rows" ADD CONSTRAINT "pages_nutrition_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nutrition_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nutrition_products" ADD CONSTRAINT "nutrition_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nutrition"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nutrition" ADD CONSTRAINT "nutrition_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_order_steps_steps" ADD CONSTRAINT "pages_blocks_pastry_order_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_order_steps_steps" ADD CONSTRAINT "pages_blocks_pastry_order_steps_steps_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_order_steps_steps" ADD CONSTRAINT "pages_blocks_pastry_order_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pastry_order_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_order_steps" ADD CONSTRAINT "pages_blocks_pastry_order_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_order_products" ADD CONSTRAINT "pages_blocks_pastry_order_products_corporate_form_id_id_forms_id_fk" FOREIGN KEY ("corporate_form_id_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_order_products" ADD CONSTRAINT "pages_blocks_pastry_order_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_break_hero_catalogs" ADD CONSTRAINT "pages_blocks_pastry_break_hero_catalogs_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_break_hero_catalogs" ADD CONSTRAINT "pages_blocks_pastry_break_hero_catalogs_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_break_hero_catalogs" ADD CONSTRAINT "pages_blocks_pastry_break_hero_catalogs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pastry_break_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_break_hero" ADD CONSTRAINT "pages_blocks_pastry_break_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_break_hero" ADD CONSTRAINT "pages_blocks_pastry_break_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_break_story" ADD CONSTRAINT "pages_blocks_pastry_break_story_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_break_story" ADD CONSTRAINT "pages_blocks_pastry_break_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_break_gallery" ADD CONSTRAINT "pages_blocks_pastry_break_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_break_video" ADD CONSTRAINT "pages_blocks_pastry_break_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_break_video" ADD CONSTRAINT "pages_blocks_pastry_break_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pastry_break_social" ADD CONSTRAINT "pages_blocks_pastry_break_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "facilities_items" ADD CONSTRAINT "facilities_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "facilities_items" ADD CONSTRAINT "facilities_items_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "facilities_items" ADD CONSTRAINT "facilities_items_popup_image_id_media_id_fk" FOREIGN KEY ("popup_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "facilities_items" ADD CONSTRAINT "facilities_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."facilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "facilities" ADD CONSTRAINT "facilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_videos_youtube_channel_stats" ADD CONSTRAINT "pages_blocks_videos_youtube_channel_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_videos_youtube_channel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_videos_youtube_channel" ADD CONSTRAINT "pages_blocks_videos_youtube_channel_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_videos_youtube_channel" ADD CONSTRAINT "pages_blocks_videos_youtube_channel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_videos_video_list_items" ADD CONSTRAINT "pages_blocks_videos_video_list_items_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_videos_video_list_items" ADD CONSTRAINT "pages_blocks_videos_video_list_items_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_videos_video_list_items" ADD CONSTRAINT "pages_blocks_videos_video_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_videos_video_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_videos_video_list" ADD CONSTRAINT "pages_blocks_videos_video_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_general_page_hero" ADD CONSTRAINT "_pages_v_blocks_general_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_general_rich_text" ADD CONSTRAINT "_pages_v_blocks_general_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_general_image" ADD CONSTRAINT "_pages_v_blocks_general_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_general_image" ADD CONSTRAINT "_pages_v_blocks_general_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_general_faq_items" ADD CONSTRAINT "_pages_v_blocks_general_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_general_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_general_faq" ADD CONSTRAINT "_pages_v_blocks_general_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_general_news" ADD CONSTRAINT "_pages_v_blocks_general_news_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_general_post_list" ADD CONSTRAINT "_pages_v_blocks_general_post_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_general_certificate_list" ADD CONSTRAINT "_pages_v_blocks_general_certificate_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero_slider_slides" ADD CONSTRAINT "_pages_v_blocks_home_hero_slider_slides_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero_slider_slides" ADD CONSTRAINT "_pages_v_blocks_home_hero_slider_slides_mobile_media_id_media_id_fk" FOREIGN KEY ("mobile_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero_slider_slides" ADD CONSTRAINT "_pages_v_blocks_home_hero_slider_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_hero_slider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero_slider" ADD CONSTRAINT "_pages_v_blocks_home_hero_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_best_sellers" ADD CONSTRAINT "_pages_v_blocks_home_best_sellers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_franchising" ADD CONSTRAINT "_pages_v_blocks_home_franchising_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_story_slides" ADD CONSTRAINT "_pages_v_blocks_home_story_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_story_slides" ADD CONSTRAINT "_pages_v_blocks_home_story_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_story" ADD CONSTRAINT "_pages_v_blocks_home_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_visit" ADD CONSTRAINT "_pages_v_blocks_home_visit_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_visit" ADD CONSTRAINT "_pages_v_blocks_home_visit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_dealers" ADD CONSTRAINT "_pages_v_blocks_home_dealers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_video" ADD CONSTRAINT "_pages_v_blocks_about_us_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_video" ADD CONSTRAINT "_pages_v_blocks_about_us_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_story" ADD CONSTRAINT "_pages_v_blocks_about_us_story_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_story" ADD CONSTRAINT "_pages_v_blocks_about_us_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_features_cards" ADD CONSTRAINT "_pages_v_blocks_about_us_features_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_features_cards" ADD CONSTRAINT "_pages_v_blocks_about_us_features_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_us_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_features" ADD CONSTRAINT "_pages_v_blocks_about_us_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_vision" ADD CONSTRAINT "_pages_v_blocks_about_us_vision_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_vision" ADD CONSTRAINT "_pages_v_blocks_about_us_vision_quote_image_id_media_id_fk" FOREIGN KEY ("quote_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_vision" ADD CONSTRAINT "_pages_v_blocks_about_us_vision_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_history_items" ADD CONSTRAINT "_pages_v_blocks_about_us_history_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_history_items" ADD CONSTRAINT "_pages_v_blocks_about_us_history_items_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_history_items" ADD CONSTRAINT "_pages_v_blocks_about_us_history_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_us_history"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_us_history" ADD CONSTRAINT "_pages_v_blocks_about_us_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_franchising_intro" ADD CONSTRAINT "_pages_v_blocks_franchising_intro_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_franchising_intro" ADD CONSTRAINT "_pages_v_blocks_franchising_intro_pinned_image_id_media_id_fk" FOREIGN KEY ("pinned_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_franchising_intro" ADD CONSTRAINT "_pages_v_blocks_franchising_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_franchising_process_steps" ADD CONSTRAINT "_pages_v_blocks_franchising_process_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_franchising_process_steps" ADD CONSTRAINT "_pages_v_blocks_franchising_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_franchising_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_franchising_process" ADD CONSTRAINT "_pages_v_blocks_franchising_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_franchising_application_form" ADD CONSTRAINT "_pages_v_blocks_franchising_application_form_form_id_id_forms_id_fk" FOREIGN KEY ("form_id_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_franchising_application_form" ADD CONSTRAINT "_pages_v_blocks_franchising_application_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_franchising_concept_slider_slides" ADD CONSTRAINT "_pages_v_blocks_franchising_concept_slider_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_franchising_concept_slider_slides" ADD CONSTRAINT "_pages_v_blocks_franchising_concept_slider_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_franchising_concept_slider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_franchising_concept_slider" ADD CONSTRAINT "_pages_v_blocks_franchising_concept_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_career_positions_positions" ADD CONSTRAINT "_pages_v_blocks_career_positions_positions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_career_positions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_career_positions" ADD CONSTRAINT "_pages_v_blocks_career_positions_form_id_id_forms_id_fk" FOREIGN KEY ("form_id_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_career_positions" ADD CONSTRAINT "_pages_v_blocks_career_positions_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_career_positions" ADD CONSTRAINT "_pages_v_blocks_career_positions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_main" ADD CONSTRAINT "_pages_v_blocks_contact_main_form_id_id_forms_id_fk" FOREIGN KEY ("form_id_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_main" ADD CONSTRAINT "_pages_v_blocks_contact_main_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_nutrition_rows_v" ADD CONSTRAINT "_pages_nutrition_rows_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_nutrition_v_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_nutrition_v_products" ADD CONSTRAINT "_nutrition_v_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_nutrition_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_nutrition_v" ADD CONSTRAINT "_nutrition_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_order_steps_steps" ADD CONSTRAINT "_pages_v_blocks_pastry_order_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_order_steps_steps" ADD CONSTRAINT "_pages_v_blocks_pastry_order_steps_steps_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_order_steps_steps" ADD CONSTRAINT "_pages_v_blocks_pastry_order_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pastry_order_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_order_steps" ADD CONSTRAINT "_pages_v_blocks_pastry_order_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_order_products" ADD CONSTRAINT "_pages_v_blocks_pastry_order_products_corporate_form_id_id_forms_id_fk" FOREIGN KEY ("corporate_form_id_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_order_products" ADD CONSTRAINT "_pages_v_blocks_pastry_order_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_break_hero_catalogs" ADD CONSTRAINT "_pages_v_blocks_pastry_break_hero_catalogs_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_break_hero_catalogs" ADD CONSTRAINT "_pages_v_blocks_pastry_break_hero_catalogs_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_break_hero_catalogs" ADD CONSTRAINT "_pages_v_blocks_pastry_break_hero_catalogs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pastry_break_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_break_hero" ADD CONSTRAINT "_pages_v_blocks_pastry_break_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_break_hero" ADD CONSTRAINT "_pages_v_blocks_pastry_break_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_break_story" ADD CONSTRAINT "_pages_v_blocks_pastry_break_story_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_break_story" ADD CONSTRAINT "_pages_v_blocks_pastry_break_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_break_gallery" ADD CONSTRAINT "_pages_v_blocks_pastry_break_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_break_video" ADD CONSTRAINT "_pages_v_blocks_pastry_break_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_break_video" ADD CONSTRAINT "_pages_v_blocks_pastry_break_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pastry_break_social" ADD CONSTRAINT "_pages_v_blocks_pastry_break_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_facilities_v_items" ADD CONSTRAINT "_facilities_v_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_facilities_v_items" ADD CONSTRAINT "_facilities_v_items_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_facilities_v_items" ADD CONSTRAINT "_facilities_v_items_popup_image_id_media_id_fk" FOREIGN KEY ("popup_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_facilities_v_items" ADD CONSTRAINT "_facilities_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_facilities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_facilities_v" ADD CONSTRAINT "_facilities_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_videos_youtube_channel_stats" ADD CONSTRAINT "_pages_v_blocks_videos_youtube_channel_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_videos_youtube_channel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_videos_youtube_channel" ADD CONSTRAINT "_pages_v_blocks_videos_youtube_channel_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_videos_youtube_channel" ADD CONSTRAINT "_pages_v_blocks_videos_youtube_channel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_videos_video_list_items" ADD CONSTRAINT "_pages_v_blocks_videos_video_list_items_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_videos_video_list_items" ADD CONSTRAINT "_pages_v_blocks_videos_video_list_items_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_videos_video_list_items" ADD CONSTRAINT "_pages_v_blocks_videos_video_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_videos_video_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_videos_video_list" ADD CONSTRAINT "_pages_v_blocks_videos_video_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_parent_id_pages_id_fk" FOREIGN KEY ("version_parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_locales" ADD CONSTRAINT "categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_locales" ADD CONSTRAINT "products_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_variants" ADD CONSTRAINT "product_variants_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_variants" ADD CONSTRAINT "product_variants_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "dealers" ADD CONSTRAINT "dealers_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certificates" ADD CONSTRAINT "certificates_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certificates" ADD CONSTRAINT "certificates_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certificates_locales" ADD CONSTRAINT "certificates_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_rels" ADD CONSTRAINT "certificates_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates_rels" ADD CONSTRAINT "certificates_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders_activity" ADD CONSTRAINT "orders_activity_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_activity" ADD CONSTRAINT "orders_activity_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders" ADD CONSTRAINT "orders_dealer_id_dealers_id_fk" FOREIGN KEY ("dealer_id") REFERENCES "public"."dealers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forms_fields_options" ADD CONSTRAINT "forms_fields_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_fields"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_fields_options_locales" ADD CONSTRAINT "forms_fields_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_fields_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_fields" ADD CONSTRAINT "forms_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_fields_locales" ADD CONSTRAINT "forms_fields_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_fields"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_locales" ADD CONSTRAINT "forms_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_texts" ADD CONSTRAINT "forms_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_submissions_rels" ADD CONSTRAINT "form_submissions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_rels" ADD CONSTRAINT "form_submissions_rels_private_files_fk" FOREIGN KEY ("private_files_id") REFERENCES "public"."private_files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders_folder_type" ADD CONSTRAINT "payload_folders_folder_type_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders" ADD CONSTRAINT "payload_folders_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_product_variants_fk" FOREIGN KEY ("product_variants_id") REFERENCES "public"."product_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_dealers_fk" FOREIGN KEY ("dealers_id") REFERENCES "public"."dealers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_certificates_fk" FOREIGN KEY ("certificates_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_orders_fk" FOREIGN KEY ("orders_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_private_files_fk" FOREIGN KEY ("private_files_id") REFERENCES "public"."private_files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_subscribers_fk" FOREIGN KEY ("subscribers_id") REFERENCES "public"."subscribers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_payload_folders_fk" FOREIGN KEY ("payload_folders_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "menus_header_left_children" ADD CONSTRAINT "menus_header_left_children_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "menus_header_left_children" ADD CONSTRAINT "menus_header_left_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."menus_header_left"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "menus_header_left" ADD CONSTRAINT "menus_header_left_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "menus_header_left" ADD CONSTRAINT "menus_header_left_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "menus_header_right_children" ADD CONSTRAINT "menus_header_right_children_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "menus_header_right_children" ADD CONSTRAINT "menus_header_right_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."menus_header_right"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "menus_header_right" ADD CONSTRAINT "menus_header_right_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "menus_header_right" ADD CONSTRAINT "menus_header_right_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "menus_footer" ADD CONSTRAINT "menus_footer_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "menus_footer" ADD CONSTRAINT "menus_footer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "menus_law" ADD CONSTRAINT "menus_law_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "menus_law" ADD CONSTRAINT "menus_law_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_social_accounts" ADD CONSTRAINT "settings_social_accounts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_general_logo_id_media_id_fk" FOREIGN KEY ("general_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_general_favicon_id_media_id_fk" FOREIGN KEY ("general_favicon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_general_default_image_id_media_id_fk" FOREIGN KEY ("general_default_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_seo_og_image_id_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_locales" ADD CONSTRAINT "settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_texts" ADD CONSTRAINT "settings_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_general_page_hero_order_idx" ON "pages_blocks_general_page_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_general_page_hero_parent_id_idx" ON "pages_blocks_general_page_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_general_page_hero_path_idx" ON "pages_blocks_general_page_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_general_page_hero_locale_idx" ON "pages_blocks_general_page_hero" USING btree ("_locale");
  CREATE INDEX "pages_blocks_general_rich_text_order_idx" ON "pages_blocks_general_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_general_rich_text_parent_id_idx" ON "pages_blocks_general_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_general_rich_text_path_idx" ON "pages_blocks_general_rich_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_general_rich_text_locale_idx" ON "pages_blocks_general_rich_text" USING btree ("_locale");
  CREATE INDEX "pages_blocks_general_image_order_idx" ON "pages_blocks_general_image" USING btree ("_order");
  CREATE INDEX "pages_blocks_general_image_parent_id_idx" ON "pages_blocks_general_image" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_general_image_path_idx" ON "pages_blocks_general_image" USING btree ("_path");
  CREATE INDEX "pages_blocks_general_image_locale_idx" ON "pages_blocks_general_image" USING btree ("_locale");
  CREATE INDEX "pages_blocks_general_image_image_idx" ON "pages_blocks_general_image" USING btree ("image_id");
  CREATE INDEX "pages_blocks_general_faq_items_order_idx" ON "pages_blocks_general_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_general_faq_items_parent_id_idx" ON "pages_blocks_general_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_general_faq_items_locale_idx" ON "pages_blocks_general_faq_items" USING btree ("_locale");
  CREATE INDEX "pages_blocks_general_faq_order_idx" ON "pages_blocks_general_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_general_faq_parent_id_idx" ON "pages_blocks_general_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_general_faq_path_idx" ON "pages_blocks_general_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_general_faq_locale_idx" ON "pages_blocks_general_faq" USING btree ("_locale");
  CREATE INDEX "pages_blocks_general_news_order_idx" ON "pages_blocks_general_news" USING btree ("_order");
  CREATE INDEX "pages_blocks_general_news_parent_id_idx" ON "pages_blocks_general_news" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_general_news_path_idx" ON "pages_blocks_general_news" USING btree ("_path");
  CREATE INDEX "pages_blocks_general_news_locale_idx" ON "pages_blocks_general_news" USING btree ("_locale");
  CREATE INDEX "pages_blocks_general_post_list_order_idx" ON "pages_blocks_general_post_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_general_post_list_parent_id_idx" ON "pages_blocks_general_post_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_general_post_list_path_idx" ON "pages_blocks_general_post_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_general_post_list_locale_idx" ON "pages_blocks_general_post_list" USING btree ("_locale");
  CREATE INDEX "pages_blocks_general_certificate_list_order_idx" ON "pages_blocks_general_certificate_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_general_certificate_list_parent_id_idx" ON "pages_blocks_general_certificate_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_general_certificate_list_path_idx" ON "pages_blocks_general_certificate_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_general_certificate_list_locale_idx" ON "pages_blocks_general_certificate_list" USING btree ("_locale");
  CREATE INDEX "pages_blocks_home_hero_slider_slides_order_idx" ON "pages_blocks_home_hero_slider_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_hero_slider_slides_parent_id_idx" ON "pages_blocks_home_hero_slider_slides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_hero_slider_slides_locale_idx" ON "pages_blocks_home_hero_slider_slides" USING btree ("_locale");
  CREATE INDEX "pages_blocks_home_hero_slider_slides_media_idx" ON "pages_blocks_home_hero_slider_slides" USING btree ("media_id");
  CREATE INDEX "pages_blocks_home_hero_slider_slides_mobile_media_idx" ON "pages_blocks_home_hero_slider_slides" USING btree ("mobile_media_id");
  CREATE INDEX "pages_blocks_home_hero_slider_order_idx" ON "pages_blocks_home_hero_slider" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_hero_slider_parent_id_idx" ON "pages_blocks_home_hero_slider" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_hero_slider_path_idx" ON "pages_blocks_home_hero_slider" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_hero_slider_locale_idx" ON "pages_blocks_home_hero_slider" USING btree ("_locale");
  CREATE INDEX "pages_blocks_home_best_sellers_order_idx" ON "pages_blocks_home_best_sellers" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_best_sellers_parent_id_idx" ON "pages_blocks_home_best_sellers" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_best_sellers_path_idx" ON "pages_blocks_home_best_sellers" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_best_sellers_locale_idx" ON "pages_blocks_home_best_sellers" USING btree ("_locale");
  CREATE INDEX "pages_blocks_home_franchising_order_idx" ON "pages_blocks_home_franchising" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_franchising_parent_id_idx" ON "pages_blocks_home_franchising" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_franchising_path_idx" ON "pages_blocks_home_franchising" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_franchising_locale_idx" ON "pages_blocks_home_franchising" USING btree ("_locale");
  CREATE INDEX "pages_blocks_home_story_slides_order_idx" ON "pages_blocks_home_story_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_story_slides_parent_id_idx" ON "pages_blocks_home_story_slides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_story_slides_locale_idx" ON "pages_blocks_home_story_slides" USING btree ("_locale");
  CREATE INDEX "pages_blocks_home_story_slides_image_idx" ON "pages_blocks_home_story_slides" USING btree ("image_id");
  CREATE INDEX "pages_blocks_home_story_order_idx" ON "pages_blocks_home_story" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_story_parent_id_idx" ON "pages_blocks_home_story" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_story_path_idx" ON "pages_blocks_home_story" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_story_locale_idx" ON "pages_blocks_home_story" USING btree ("_locale");
  CREATE INDEX "pages_blocks_home_visit_order_idx" ON "pages_blocks_home_visit" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_visit_parent_id_idx" ON "pages_blocks_home_visit" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_visit_path_idx" ON "pages_blocks_home_visit" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_visit_locale_idx" ON "pages_blocks_home_visit" USING btree ("_locale");
  CREATE INDEX "pages_blocks_home_visit_video_idx" ON "pages_blocks_home_visit" USING btree ("video_id");
  CREATE INDEX "pages_blocks_home_dealers_order_idx" ON "pages_blocks_home_dealers" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_dealers_parent_id_idx" ON "pages_blocks_home_dealers" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_dealers_path_idx" ON "pages_blocks_home_dealers" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_dealers_locale_idx" ON "pages_blocks_home_dealers" USING btree ("_locale");
  CREATE INDEX "pages_blocks_about_us_video_order_idx" ON "pages_blocks_about_us_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_us_video_parent_id_idx" ON "pages_blocks_about_us_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_us_video_path_idx" ON "pages_blocks_about_us_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_us_video_locale_idx" ON "pages_blocks_about_us_video" USING btree ("_locale");
  CREATE INDEX "pages_blocks_about_us_video_video_idx" ON "pages_blocks_about_us_video" USING btree ("video_id");
  CREATE INDEX "pages_blocks_about_us_story_order_idx" ON "pages_blocks_about_us_story" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_us_story_parent_id_idx" ON "pages_blocks_about_us_story" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_us_story_path_idx" ON "pages_blocks_about_us_story" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_us_story_locale_idx" ON "pages_blocks_about_us_story" USING btree ("_locale");
  CREATE INDEX "pages_blocks_about_us_story_video_idx" ON "pages_blocks_about_us_story" USING btree ("video_id");
  CREATE INDEX "pages_blocks_about_us_features_cards_order_idx" ON "pages_blocks_about_us_features_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_us_features_cards_parent_id_idx" ON "pages_blocks_about_us_features_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_us_features_cards_locale_idx" ON "pages_blocks_about_us_features_cards" USING btree ("_locale");
  CREATE INDEX "pages_blocks_about_us_features_cards_icon_idx" ON "pages_blocks_about_us_features_cards" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_about_us_features_order_idx" ON "pages_blocks_about_us_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_us_features_parent_id_idx" ON "pages_blocks_about_us_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_us_features_path_idx" ON "pages_blocks_about_us_features" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_us_features_locale_idx" ON "pages_blocks_about_us_features" USING btree ("_locale");
  CREATE INDEX "pages_blocks_about_us_vision_order_idx" ON "pages_blocks_about_us_vision" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_us_vision_parent_id_idx" ON "pages_blocks_about_us_vision" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_us_vision_path_idx" ON "pages_blocks_about_us_vision" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_us_vision_locale_idx" ON "pages_blocks_about_us_vision" USING btree ("_locale");
  CREATE INDEX "pages_blocks_about_us_vision_image_idx" ON "pages_blocks_about_us_vision" USING btree ("image_id");
  CREATE INDEX "pages_blocks_about_us_vision_quote_quote_image_idx" ON "pages_blocks_about_us_vision" USING btree ("quote_image_id");
  CREATE INDEX "pages_blocks_about_us_history_items_order_idx" ON "pages_blocks_about_us_history_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_us_history_items_parent_id_idx" ON "pages_blocks_about_us_history_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_us_history_items_locale_idx" ON "pages_blocks_about_us_history_items" USING btree ("_locale");
  CREATE INDEX "pages_blocks_about_us_history_items_image_idx" ON "pages_blocks_about_us_history_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_about_us_history_items_video_idx" ON "pages_blocks_about_us_history_items" USING btree ("video_id");
  CREATE INDEX "pages_blocks_about_us_history_order_idx" ON "pages_blocks_about_us_history" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_us_history_parent_id_idx" ON "pages_blocks_about_us_history" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_us_history_path_idx" ON "pages_blocks_about_us_history" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_us_history_locale_idx" ON "pages_blocks_about_us_history" USING btree ("_locale");
  CREATE INDEX "pages_blocks_franchising_intro_order_idx" ON "pages_blocks_franchising_intro" USING btree ("_order");
  CREATE INDEX "pages_blocks_franchising_intro_parent_id_idx" ON "pages_blocks_franchising_intro" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_franchising_intro_path_idx" ON "pages_blocks_franchising_intro" USING btree ("_path");
  CREATE INDEX "pages_blocks_franchising_intro_locale_idx" ON "pages_blocks_franchising_intro" USING btree ("_locale");
  CREATE INDEX "pages_blocks_franchising_intro_image_idx" ON "pages_blocks_franchising_intro" USING btree ("image_id");
  CREATE INDEX "pages_blocks_franchising_intro_pinned_image_idx" ON "pages_blocks_franchising_intro" USING btree ("pinned_image_id");
  CREATE INDEX "pages_blocks_franchising_process_steps_order_idx" ON "pages_blocks_franchising_process_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_franchising_process_steps_parent_id_idx" ON "pages_blocks_franchising_process_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_franchising_process_steps_locale_idx" ON "pages_blocks_franchising_process_steps" USING btree ("_locale");
  CREATE INDEX "pages_blocks_franchising_process_steps_image_idx" ON "pages_blocks_franchising_process_steps" USING btree ("image_id");
  CREATE INDEX "pages_blocks_franchising_process_order_idx" ON "pages_blocks_franchising_process" USING btree ("_order");
  CREATE INDEX "pages_blocks_franchising_process_parent_id_idx" ON "pages_blocks_franchising_process" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_franchising_process_path_idx" ON "pages_blocks_franchising_process" USING btree ("_path");
  CREATE INDEX "pages_blocks_franchising_process_locale_idx" ON "pages_blocks_franchising_process" USING btree ("_locale");
  CREATE INDEX "pages_blocks_franchising_application_form_order_idx" ON "pages_blocks_franchising_application_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_franchising_application_form_parent_id_idx" ON "pages_blocks_franchising_application_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_franchising_application_form_path_idx" ON "pages_blocks_franchising_application_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_franchising_application_form_locale_idx" ON "pages_blocks_franchising_application_form" USING btree ("_locale");
  CREATE INDEX "pages_blocks_franchising_application_form_form_id_idx" ON "pages_blocks_franchising_application_form" USING btree ("form_id_id");
  CREATE INDEX "pages_blocks_franchising_concept_slider_slides_order_idx" ON "pages_blocks_franchising_concept_slider_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_franchising_concept_slider_slides_parent_id_idx" ON "pages_blocks_franchising_concept_slider_slides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_franchising_concept_slider_slides_locale_idx" ON "pages_blocks_franchising_concept_slider_slides" USING btree ("_locale");
  CREATE INDEX "pages_blocks_franchising_concept_slider_slides_image_idx" ON "pages_blocks_franchising_concept_slider_slides" USING btree ("image_id");
  CREATE INDEX "pages_blocks_franchising_concept_slider_order_idx" ON "pages_blocks_franchising_concept_slider" USING btree ("_order");
  CREATE INDEX "pages_blocks_franchising_concept_slider_parent_id_idx" ON "pages_blocks_franchising_concept_slider" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_franchising_concept_slider_path_idx" ON "pages_blocks_franchising_concept_slider" USING btree ("_path");
  CREATE INDEX "pages_blocks_franchising_concept_slider_locale_idx" ON "pages_blocks_franchising_concept_slider" USING btree ("_locale");
  CREATE INDEX "pages_blocks_career_positions_positions_order_idx" ON "pages_blocks_career_positions_positions" USING btree ("_order");
  CREATE INDEX "pages_blocks_career_positions_positions_parent_id_idx" ON "pages_blocks_career_positions_positions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_career_positions_positions_locale_idx" ON "pages_blocks_career_positions_positions" USING btree ("_locale");
  CREATE INDEX "pages_blocks_career_positions_order_idx" ON "pages_blocks_career_positions" USING btree ("_order");
  CREATE INDEX "pages_blocks_career_positions_parent_id_idx" ON "pages_blocks_career_positions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_career_positions_path_idx" ON "pages_blocks_career_positions" USING btree ("_path");
  CREATE INDEX "pages_blocks_career_positions_locale_idx" ON "pages_blocks_career_positions" USING btree ("_locale");
  CREATE INDEX "pages_blocks_career_positions_form_id_idx" ON "pages_blocks_career_positions" USING btree ("form_id_id");
  CREATE INDEX "pages_blocks_career_positions_image_idx" ON "pages_blocks_career_positions" USING btree ("image_id");
  CREATE INDEX "pages_blocks_contact_main_order_idx" ON "pages_blocks_contact_main" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_main_parent_id_idx" ON "pages_blocks_contact_main" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_main_path_idx" ON "pages_blocks_contact_main" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_main_locale_idx" ON "pages_blocks_contact_main" USING btree ("_locale");
  CREATE INDEX "pages_blocks_contact_main_form_id_idx" ON "pages_blocks_contact_main" USING btree ("form_id_id");
  CREATE INDEX "pages_nutrition_rows_order_idx" ON "pages_nutrition_rows" USING btree ("_order");
  CREATE INDEX "pages_nutrition_rows_parent_id_idx" ON "pages_nutrition_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_nutrition_rows_locale_idx" ON "pages_nutrition_rows" USING btree ("_locale");
  CREATE INDEX "nutrition_products_order_idx" ON "nutrition_products" USING btree ("_order");
  CREATE INDEX "nutrition_products_parent_id_idx" ON "nutrition_products" USING btree ("_parent_id");
  CREATE INDEX "nutrition_products_locale_idx" ON "nutrition_products" USING btree ("_locale");
  CREATE INDEX "nutrition_order_idx" ON "nutrition" USING btree ("_order");
  CREATE INDEX "nutrition_parent_id_idx" ON "nutrition" USING btree ("_parent_id");
  CREATE INDEX "nutrition_path_idx" ON "nutrition" USING btree ("_path");
  CREATE INDEX "nutrition_locale_idx" ON "nutrition" USING btree ("_locale");
  CREATE INDEX "pages_blocks_pastry_order_steps_steps_order_idx" ON "pages_blocks_pastry_order_steps_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_pastry_order_steps_steps_parent_id_idx" ON "pages_blocks_pastry_order_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pastry_order_steps_steps_locale_idx" ON "pages_blocks_pastry_order_steps_steps" USING btree ("_locale");
  CREATE INDEX "pages_blocks_pastry_order_steps_steps_image_idx" ON "pages_blocks_pastry_order_steps_steps" USING btree ("image_id");
  CREATE INDEX "pages_blocks_pastry_order_steps_steps_icon_idx" ON "pages_blocks_pastry_order_steps_steps" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_pastry_order_steps_order_idx" ON "pages_blocks_pastry_order_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_pastry_order_steps_parent_id_idx" ON "pages_blocks_pastry_order_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pastry_order_steps_path_idx" ON "pages_blocks_pastry_order_steps" USING btree ("_path");
  CREATE INDEX "pages_blocks_pastry_order_steps_locale_idx" ON "pages_blocks_pastry_order_steps" USING btree ("_locale");
  CREATE INDEX "pages_blocks_pastry_order_products_order_idx" ON "pages_blocks_pastry_order_products" USING btree ("_order");
  CREATE INDEX "pages_blocks_pastry_order_products_parent_id_idx" ON "pages_blocks_pastry_order_products" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pastry_order_products_path_idx" ON "pages_blocks_pastry_order_products" USING btree ("_path");
  CREATE INDEX "pages_blocks_pastry_order_products_locale_idx" ON "pages_blocks_pastry_order_products" USING btree ("_locale");
  CREATE INDEX "pages_blocks_pastry_order_products_corporate_form_id_idx" ON "pages_blocks_pastry_order_products" USING btree ("corporate_form_id_id");
  CREATE INDEX "pages_blocks_pastry_break_hero_catalogs_order_idx" ON "pages_blocks_pastry_break_hero_catalogs" USING btree ("_order");
  CREATE INDEX "pages_blocks_pastry_break_hero_catalogs_parent_id_idx" ON "pages_blocks_pastry_break_hero_catalogs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pastry_break_hero_catalogs_locale_idx" ON "pages_blocks_pastry_break_hero_catalogs" USING btree ("_locale");
  CREATE INDEX "pages_blocks_pastry_break_hero_catalogs_cover_idx" ON "pages_blocks_pastry_break_hero_catalogs" USING btree ("cover_id");
  CREATE INDEX "pages_blocks_pastry_break_hero_catalogs_file_idx" ON "pages_blocks_pastry_break_hero_catalogs" USING btree ("file_id");
  CREATE INDEX "pages_blocks_pastry_break_hero_order_idx" ON "pages_blocks_pastry_break_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_pastry_break_hero_parent_id_idx" ON "pages_blocks_pastry_break_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pastry_break_hero_path_idx" ON "pages_blocks_pastry_break_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_pastry_break_hero_locale_idx" ON "pages_blocks_pastry_break_hero" USING btree ("_locale");
  CREATE INDEX "pages_blocks_pastry_break_hero_image_idx" ON "pages_blocks_pastry_break_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_pastry_break_story_order_idx" ON "pages_blocks_pastry_break_story" USING btree ("_order");
  CREATE INDEX "pages_blocks_pastry_break_story_parent_id_idx" ON "pages_blocks_pastry_break_story" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pastry_break_story_path_idx" ON "pages_blocks_pastry_break_story" USING btree ("_path");
  CREATE INDEX "pages_blocks_pastry_break_story_locale_idx" ON "pages_blocks_pastry_break_story" USING btree ("_locale");
  CREATE INDEX "pages_blocks_pastry_break_story_image_idx" ON "pages_blocks_pastry_break_story" USING btree ("image_id");
  CREATE INDEX "pages_blocks_pastry_break_gallery_order_idx" ON "pages_blocks_pastry_break_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_pastry_break_gallery_parent_id_idx" ON "pages_blocks_pastry_break_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pastry_break_gallery_path_idx" ON "pages_blocks_pastry_break_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_pastry_break_gallery_locale_idx" ON "pages_blocks_pastry_break_gallery" USING btree ("_locale");
  CREATE INDEX "pages_blocks_pastry_break_video_order_idx" ON "pages_blocks_pastry_break_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_pastry_break_video_parent_id_idx" ON "pages_blocks_pastry_break_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pastry_break_video_path_idx" ON "pages_blocks_pastry_break_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_pastry_break_video_locale_idx" ON "pages_blocks_pastry_break_video" USING btree ("_locale");
  CREATE INDEX "pages_blocks_pastry_break_video_video_idx" ON "pages_blocks_pastry_break_video" USING btree ("video_id");
  CREATE INDEX "pages_blocks_pastry_break_social_order_idx" ON "pages_blocks_pastry_break_social" USING btree ("_order");
  CREATE INDEX "pages_blocks_pastry_break_social_parent_id_idx" ON "pages_blocks_pastry_break_social" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pastry_break_social_path_idx" ON "pages_blocks_pastry_break_social" USING btree ("_path");
  CREATE INDEX "pages_blocks_pastry_break_social_locale_idx" ON "pages_blocks_pastry_break_social" USING btree ("_locale");
  CREATE INDEX "facilities_items_order_idx" ON "facilities_items" USING btree ("_order");
  CREATE INDEX "facilities_items_parent_id_idx" ON "facilities_items" USING btree ("_parent_id");
  CREATE INDEX "facilities_items_locale_idx" ON "facilities_items" USING btree ("_locale");
  CREATE INDEX "facilities_items_image_idx" ON "facilities_items" USING btree ("image_id");
  CREATE INDEX "facilities_items_thumbnail_idx" ON "facilities_items" USING btree ("thumbnail_id");
  CREATE INDEX "facilities_items_popup_image_idx" ON "facilities_items" USING btree ("popup_image_id");
  CREATE INDEX "facilities_order_idx" ON "facilities" USING btree ("_order");
  CREATE INDEX "facilities_parent_id_idx" ON "facilities" USING btree ("_parent_id");
  CREATE INDEX "facilities_path_idx" ON "facilities" USING btree ("_path");
  CREATE INDEX "facilities_locale_idx" ON "facilities" USING btree ("_locale");
  CREATE INDEX "pages_blocks_videos_youtube_channel_stats_order_idx" ON "pages_blocks_videos_youtube_channel_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_videos_youtube_channel_stats_parent_id_idx" ON "pages_blocks_videos_youtube_channel_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_videos_youtube_channel_stats_locale_idx" ON "pages_blocks_videos_youtube_channel_stats" USING btree ("_locale");
  CREATE INDEX "pages_blocks_videos_youtube_channel_order_idx" ON "pages_blocks_videos_youtube_channel" USING btree ("_order");
  CREATE INDEX "pages_blocks_videos_youtube_channel_parent_id_idx" ON "pages_blocks_videos_youtube_channel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_videos_youtube_channel_path_idx" ON "pages_blocks_videos_youtube_channel" USING btree ("_path");
  CREATE INDEX "pages_blocks_videos_youtube_channel_locale_idx" ON "pages_blocks_videos_youtube_channel" USING btree ("_locale");
  CREATE INDEX "pages_blocks_videos_youtube_channel_logo_idx" ON "pages_blocks_videos_youtube_channel" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_videos_video_list_items_order_idx" ON "pages_blocks_videos_video_list_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_videos_video_list_items_parent_id_idx" ON "pages_blocks_videos_video_list_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_videos_video_list_items_locale_idx" ON "pages_blocks_videos_video_list_items" USING btree ("_locale");
  CREATE INDEX "pages_blocks_videos_video_list_items_video_idx" ON "pages_blocks_videos_video_list_items" USING btree ("video_id");
  CREATE INDEX "pages_blocks_videos_video_list_items_cover_idx" ON "pages_blocks_videos_video_list_items" USING btree ("cover_id");
  CREATE INDEX "pages_blocks_videos_video_list_order_idx" ON "pages_blocks_videos_video_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_videos_video_list_parent_id_idx" ON "pages_blocks_videos_video_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_videos_video_list_path_idx" ON "pages_blocks_videos_video_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_videos_video_list_locale_idx" ON "pages_blocks_videos_video_list" USING btree ("_locale");
  CREATE INDEX "pages__order_idx" ON "pages" USING btree ("_order");
  CREATE INDEX "pages_parent_idx" ON "pages" USING btree ("parent_id");
  CREATE UNIQUE INDEX "pages_placeholder_idx" ON "pages" USING btree ("placeholder");
  CREATE INDEX "pages_published_at_idx" ON "pages" USING btree ("published_at");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_slug_idx" ON "pages_locales" USING btree ("slug","_locale");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_locale_idx" ON "pages_rels" USING btree ("locale");
  CREATE INDEX "pages_rels_categories_id_idx" ON "pages_rels" USING btree ("categories_id","locale");
  CREATE INDEX "pages_rels_products_id_idx" ON "pages_rels" USING btree ("products_id","locale");
  CREATE INDEX "pages_rels_media_id_idx" ON "pages_rels" USING btree ("media_id","locale");
  CREATE INDEX "_pages_v_blocks_general_page_hero_order_idx" ON "_pages_v_blocks_general_page_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_general_page_hero_parent_id_idx" ON "_pages_v_blocks_general_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_general_page_hero_path_idx" ON "_pages_v_blocks_general_page_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_general_page_hero_locale_idx" ON "_pages_v_blocks_general_page_hero" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_general_rich_text_order_idx" ON "_pages_v_blocks_general_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_general_rich_text_parent_id_idx" ON "_pages_v_blocks_general_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_general_rich_text_path_idx" ON "_pages_v_blocks_general_rich_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_general_rich_text_locale_idx" ON "_pages_v_blocks_general_rich_text" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_general_image_order_idx" ON "_pages_v_blocks_general_image" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_general_image_parent_id_idx" ON "_pages_v_blocks_general_image" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_general_image_path_idx" ON "_pages_v_blocks_general_image" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_general_image_locale_idx" ON "_pages_v_blocks_general_image" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_general_image_image_idx" ON "_pages_v_blocks_general_image" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_general_faq_items_order_idx" ON "_pages_v_blocks_general_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_general_faq_items_parent_id_idx" ON "_pages_v_blocks_general_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_general_faq_items_locale_idx" ON "_pages_v_blocks_general_faq_items" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_general_faq_order_idx" ON "_pages_v_blocks_general_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_general_faq_parent_id_idx" ON "_pages_v_blocks_general_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_general_faq_path_idx" ON "_pages_v_blocks_general_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_general_faq_locale_idx" ON "_pages_v_blocks_general_faq" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_general_news_order_idx" ON "_pages_v_blocks_general_news" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_general_news_parent_id_idx" ON "_pages_v_blocks_general_news" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_general_news_path_idx" ON "_pages_v_blocks_general_news" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_general_news_locale_idx" ON "_pages_v_blocks_general_news" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_general_post_list_order_idx" ON "_pages_v_blocks_general_post_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_general_post_list_parent_id_idx" ON "_pages_v_blocks_general_post_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_general_post_list_path_idx" ON "_pages_v_blocks_general_post_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_general_post_list_locale_idx" ON "_pages_v_blocks_general_post_list" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_general_certificate_list_order_idx" ON "_pages_v_blocks_general_certificate_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_general_certificate_list_parent_id_idx" ON "_pages_v_blocks_general_certificate_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_general_certificate_list_path_idx" ON "_pages_v_blocks_general_certificate_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_general_certificate_list_locale_idx" ON "_pages_v_blocks_general_certificate_list" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_home_hero_slider_slides_order_idx" ON "_pages_v_blocks_home_hero_slider_slides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_hero_slider_slides_parent_id_idx" ON "_pages_v_blocks_home_hero_slider_slides" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_hero_slider_slides_locale_idx" ON "_pages_v_blocks_home_hero_slider_slides" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_home_hero_slider_slides_media_idx" ON "_pages_v_blocks_home_hero_slider_slides" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_home_hero_slider_slides_mobile_media_idx" ON "_pages_v_blocks_home_hero_slider_slides" USING btree ("mobile_media_id");
  CREATE INDEX "_pages_v_blocks_home_hero_slider_order_idx" ON "_pages_v_blocks_home_hero_slider" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_hero_slider_parent_id_idx" ON "_pages_v_blocks_home_hero_slider" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_hero_slider_path_idx" ON "_pages_v_blocks_home_hero_slider" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_hero_slider_locale_idx" ON "_pages_v_blocks_home_hero_slider" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_home_best_sellers_order_idx" ON "_pages_v_blocks_home_best_sellers" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_best_sellers_parent_id_idx" ON "_pages_v_blocks_home_best_sellers" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_best_sellers_path_idx" ON "_pages_v_blocks_home_best_sellers" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_best_sellers_locale_idx" ON "_pages_v_blocks_home_best_sellers" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_home_franchising_order_idx" ON "_pages_v_blocks_home_franchising" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_franchising_parent_id_idx" ON "_pages_v_blocks_home_franchising" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_franchising_path_idx" ON "_pages_v_blocks_home_franchising" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_franchising_locale_idx" ON "_pages_v_blocks_home_franchising" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_home_story_slides_order_idx" ON "_pages_v_blocks_home_story_slides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_story_slides_parent_id_idx" ON "_pages_v_blocks_home_story_slides" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_story_slides_locale_idx" ON "_pages_v_blocks_home_story_slides" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_home_story_slides_image_idx" ON "_pages_v_blocks_home_story_slides" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_home_story_order_idx" ON "_pages_v_blocks_home_story" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_story_parent_id_idx" ON "_pages_v_blocks_home_story" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_story_path_idx" ON "_pages_v_blocks_home_story" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_story_locale_idx" ON "_pages_v_blocks_home_story" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_home_visit_order_idx" ON "_pages_v_blocks_home_visit" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_visit_parent_id_idx" ON "_pages_v_blocks_home_visit" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_visit_path_idx" ON "_pages_v_blocks_home_visit" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_visit_locale_idx" ON "_pages_v_blocks_home_visit" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_home_visit_video_idx" ON "_pages_v_blocks_home_visit" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_home_dealers_order_idx" ON "_pages_v_blocks_home_dealers" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_dealers_parent_id_idx" ON "_pages_v_blocks_home_dealers" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_dealers_path_idx" ON "_pages_v_blocks_home_dealers" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_dealers_locale_idx" ON "_pages_v_blocks_home_dealers" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_about_us_video_order_idx" ON "_pages_v_blocks_about_us_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_us_video_parent_id_idx" ON "_pages_v_blocks_about_us_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_us_video_path_idx" ON "_pages_v_blocks_about_us_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_us_video_locale_idx" ON "_pages_v_blocks_about_us_video" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_about_us_video_video_idx" ON "_pages_v_blocks_about_us_video" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_about_us_story_order_idx" ON "_pages_v_blocks_about_us_story" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_us_story_parent_id_idx" ON "_pages_v_blocks_about_us_story" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_us_story_path_idx" ON "_pages_v_blocks_about_us_story" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_us_story_locale_idx" ON "_pages_v_blocks_about_us_story" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_about_us_story_video_idx" ON "_pages_v_blocks_about_us_story" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_about_us_features_cards_order_idx" ON "_pages_v_blocks_about_us_features_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_us_features_cards_parent_id_idx" ON "_pages_v_blocks_about_us_features_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_us_features_cards_locale_idx" ON "_pages_v_blocks_about_us_features_cards" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_about_us_features_cards_icon_idx" ON "_pages_v_blocks_about_us_features_cards" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_about_us_features_order_idx" ON "_pages_v_blocks_about_us_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_us_features_parent_id_idx" ON "_pages_v_blocks_about_us_features" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_us_features_path_idx" ON "_pages_v_blocks_about_us_features" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_us_features_locale_idx" ON "_pages_v_blocks_about_us_features" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_about_us_vision_order_idx" ON "_pages_v_blocks_about_us_vision" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_us_vision_parent_id_idx" ON "_pages_v_blocks_about_us_vision" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_us_vision_path_idx" ON "_pages_v_blocks_about_us_vision" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_us_vision_locale_idx" ON "_pages_v_blocks_about_us_vision" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_about_us_vision_image_idx" ON "_pages_v_blocks_about_us_vision" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_about_us_vision_quote_quote_image_idx" ON "_pages_v_blocks_about_us_vision" USING btree ("quote_image_id");
  CREATE INDEX "_pages_v_blocks_about_us_history_items_order_idx" ON "_pages_v_blocks_about_us_history_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_us_history_items_parent_id_idx" ON "_pages_v_blocks_about_us_history_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_us_history_items_locale_idx" ON "_pages_v_blocks_about_us_history_items" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_about_us_history_items_image_idx" ON "_pages_v_blocks_about_us_history_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_about_us_history_items_video_idx" ON "_pages_v_blocks_about_us_history_items" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_about_us_history_order_idx" ON "_pages_v_blocks_about_us_history" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_us_history_parent_id_idx" ON "_pages_v_blocks_about_us_history" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_us_history_path_idx" ON "_pages_v_blocks_about_us_history" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_us_history_locale_idx" ON "_pages_v_blocks_about_us_history" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_franchising_intro_order_idx" ON "_pages_v_blocks_franchising_intro" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_franchising_intro_parent_id_idx" ON "_pages_v_blocks_franchising_intro" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_franchising_intro_path_idx" ON "_pages_v_blocks_franchising_intro" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_franchising_intro_locale_idx" ON "_pages_v_blocks_franchising_intro" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_franchising_intro_image_idx" ON "_pages_v_blocks_franchising_intro" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_franchising_intro_pinned_image_idx" ON "_pages_v_blocks_franchising_intro" USING btree ("pinned_image_id");
  CREATE INDEX "_pages_v_blocks_franchising_process_steps_order_idx" ON "_pages_v_blocks_franchising_process_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_franchising_process_steps_parent_id_idx" ON "_pages_v_blocks_franchising_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_franchising_process_steps_locale_idx" ON "_pages_v_blocks_franchising_process_steps" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_franchising_process_steps_image_idx" ON "_pages_v_blocks_franchising_process_steps" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_franchising_process_order_idx" ON "_pages_v_blocks_franchising_process" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_franchising_process_parent_id_idx" ON "_pages_v_blocks_franchising_process" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_franchising_process_path_idx" ON "_pages_v_blocks_franchising_process" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_franchising_process_locale_idx" ON "_pages_v_blocks_franchising_process" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_franchising_application_form_order_idx" ON "_pages_v_blocks_franchising_application_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_franchising_application_form_parent_id_idx" ON "_pages_v_blocks_franchising_application_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_franchising_application_form_path_idx" ON "_pages_v_blocks_franchising_application_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_franchising_application_form_locale_idx" ON "_pages_v_blocks_franchising_application_form" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_franchising_application_form_form_id_idx" ON "_pages_v_blocks_franchising_application_form" USING btree ("form_id_id");
  CREATE INDEX "_pages_v_blocks_franchising_concept_slider_slides_order_idx" ON "_pages_v_blocks_franchising_concept_slider_slides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_franchising_concept_slider_slides_parent_id_idx" ON "_pages_v_blocks_franchising_concept_slider_slides" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_franchising_concept_slider_slides_locale_idx" ON "_pages_v_blocks_franchising_concept_slider_slides" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_franchising_concept_slider_slides_image_idx" ON "_pages_v_blocks_franchising_concept_slider_slides" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_franchising_concept_slider_order_idx" ON "_pages_v_blocks_franchising_concept_slider" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_franchising_concept_slider_parent_id_idx" ON "_pages_v_blocks_franchising_concept_slider" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_franchising_concept_slider_path_idx" ON "_pages_v_blocks_franchising_concept_slider" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_franchising_concept_slider_locale_idx" ON "_pages_v_blocks_franchising_concept_slider" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_career_positions_positions_order_idx" ON "_pages_v_blocks_career_positions_positions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_career_positions_positions_parent_id_idx" ON "_pages_v_blocks_career_positions_positions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_career_positions_positions_locale_idx" ON "_pages_v_blocks_career_positions_positions" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_career_positions_order_idx" ON "_pages_v_blocks_career_positions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_career_positions_parent_id_idx" ON "_pages_v_blocks_career_positions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_career_positions_path_idx" ON "_pages_v_blocks_career_positions" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_career_positions_locale_idx" ON "_pages_v_blocks_career_positions" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_career_positions_form_id_idx" ON "_pages_v_blocks_career_positions" USING btree ("form_id_id");
  CREATE INDEX "_pages_v_blocks_career_positions_image_idx" ON "_pages_v_blocks_career_positions" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_contact_main_order_idx" ON "_pages_v_blocks_contact_main" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_main_parent_id_idx" ON "_pages_v_blocks_contact_main" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_main_path_idx" ON "_pages_v_blocks_contact_main" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_main_locale_idx" ON "_pages_v_blocks_contact_main" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_contact_main_form_id_idx" ON "_pages_v_blocks_contact_main" USING btree ("form_id_id");
  CREATE INDEX "_pages_nutrition_rows_v_order_idx" ON "_pages_nutrition_rows_v" USING btree ("_order");
  CREATE INDEX "_pages_nutrition_rows_v_parent_id_idx" ON "_pages_nutrition_rows_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_nutrition_rows_v_locale_idx" ON "_pages_nutrition_rows_v" USING btree ("_locale");
  CREATE INDEX "_nutrition_v_products_order_idx" ON "_nutrition_v_products" USING btree ("_order");
  CREATE INDEX "_nutrition_v_products_parent_id_idx" ON "_nutrition_v_products" USING btree ("_parent_id");
  CREATE INDEX "_nutrition_v_products_locale_idx" ON "_nutrition_v_products" USING btree ("_locale");
  CREATE INDEX "_nutrition_v_order_idx" ON "_nutrition_v" USING btree ("_order");
  CREATE INDEX "_nutrition_v_parent_id_idx" ON "_nutrition_v" USING btree ("_parent_id");
  CREATE INDEX "_nutrition_v_path_idx" ON "_nutrition_v" USING btree ("_path");
  CREATE INDEX "_nutrition_v_locale_idx" ON "_nutrition_v" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_pastry_order_steps_steps_order_idx" ON "_pages_v_blocks_pastry_order_steps_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pastry_order_steps_steps_parent_id_idx" ON "_pages_v_blocks_pastry_order_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pastry_order_steps_steps_locale_idx" ON "_pages_v_blocks_pastry_order_steps_steps" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_pastry_order_steps_steps_image_idx" ON "_pages_v_blocks_pastry_order_steps_steps" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_pastry_order_steps_steps_icon_idx" ON "_pages_v_blocks_pastry_order_steps_steps" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_pastry_order_steps_order_idx" ON "_pages_v_blocks_pastry_order_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pastry_order_steps_parent_id_idx" ON "_pages_v_blocks_pastry_order_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pastry_order_steps_path_idx" ON "_pages_v_blocks_pastry_order_steps" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pastry_order_steps_locale_idx" ON "_pages_v_blocks_pastry_order_steps" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_pastry_order_products_order_idx" ON "_pages_v_blocks_pastry_order_products" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pastry_order_products_parent_id_idx" ON "_pages_v_blocks_pastry_order_products" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pastry_order_products_path_idx" ON "_pages_v_blocks_pastry_order_products" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pastry_order_products_locale_idx" ON "_pages_v_blocks_pastry_order_products" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_pastry_order_products_corporate_form_id_idx" ON "_pages_v_blocks_pastry_order_products" USING btree ("corporate_form_id_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_hero_catalogs_order_idx" ON "_pages_v_blocks_pastry_break_hero_catalogs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pastry_break_hero_catalogs_parent_id_idx" ON "_pages_v_blocks_pastry_break_hero_catalogs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_hero_catalogs_locale_idx" ON "_pages_v_blocks_pastry_break_hero_catalogs" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_pastry_break_hero_catalogs_cover_idx" ON "_pages_v_blocks_pastry_break_hero_catalogs" USING btree ("cover_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_hero_catalogs_file_idx" ON "_pages_v_blocks_pastry_break_hero_catalogs" USING btree ("file_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_hero_order_idx" ON "_pages_v_blocks_pastry_break_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pastry_break_hero_parent_id_idx" ON "_pages_v_blocks_pastry_break_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_hero_path_idx" ON "_pages_v_blocks_pastry_break_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pastry_break_hero_locale_idx" ON "_pages_v_blocks_pastry_break_hero" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_pastry_break_hero_image_idx" ON "_pages_v_blocks_pastry_break_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_story_order_idx" ON "_pages_v_blocks_pastry_break_story" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pastry_break_story_parent_id_idx" ON "_pages_v_blocks_pastry_break_story" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_story_path_idx" ON "_pages_v_blocks_pastry_break_story" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pastry_break_story_locale_idx" ON "_pages_v_blocks_pastry_break_story" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_pastry_break_story_image_idx" ON "_pages_v_blocks_pastry_break_story" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_gallery_order_idx" ON "_pages_v_blocks_pastry_break_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pastry_break_gallery_parent_id_idx" ON "_pages_v_blocks_pastry_break_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_gallery_path_idx" ON "_pages_v_blocks_pastry_break_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pastry_break_gallery_locale_idx" ON "_pages_v_blocks_pastry_break_gallery" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_pastry_break_video_order_idx" ON "_pages_v_blocks_pastry_break_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pastry_break_video_parent_id_idx" ON "_pages_v_blocks_pastry_break_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_video_path_idx" ON "_pages_v_blocks_pastry_break_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pastry_break_video_locale_idx" ON "_pages_v_blocks_pastry_break_video" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_pastry_break_video_video_idx" ON "_pages_v_blocks_pastry_break_video" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_social_order_idx" ON "_pages_v_blocks_pastry_break_social" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pastry_break_social_parent_id_idx" ON "_pages_v_blocks_pastry_break_social" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pastry_break_social_path_idx" ON "_pages_v_blocks_pastry_break_social" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pastry_break_social_locale_idx" ON "_pages_v_blocks_pastry_break_social" USING btree ("_locale");
  CREATE INDEX "_facilities_v_items_order_idx" ON "_facilities_v_items" USING btree ("_order");
  CREATE INDEX "_facilities_v_items_parent_id_idx" ON "_facilities_v_items" USING btree ("_parent_id");
  CREATE INDEX "_facilities_v_items_locale_idx" ON "_facilities_v_items" USING btree ("_locale");
  CREATE INDEX "_facilities_v_items_image_idx" ON "_facilities_v_items" USING btree ("image_id");
  CREATE INDEX "_facilities_v_items_thumbnail_idx" ON "_facilities_v_items" USING btree ("thumbnail_id");
  CREATE INDEX "_facilities_v_items_popup_image_idx" ON "_facilities_v_items" USING btree ("popup_image_id");
  CREATE INDEX "_facilities_v_order_idx" ON "_facilities_v" USING btree ("_order");
  CREATE INDEX "_facilities_v_parent_id_idx" ON "_facilities_v" USING btree ("_parent_id");
  CREATE INDEX "_facilities_v_path_idx" ON "_facilities_v" USING btree ("_path");
  CREATE INDEX "_facilities_v_locale_idx" ON "_facilities_v" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_videos_youtube_channel_stats_order_idx" ON "_pages_v_blocks_videos_youtube_channel_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_videos_youtube_channel_stats_parent_id_idx" ON "_pages_v_blocks_videos_youtube_channel_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_videos_youtube_channel_stats_locale_idx" ON "_pages_v_blocks_videos_youtube_channel_stats" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_videos_youtube_channel_order_idx" ON "_pages_v_blocks_videos_youtube_channel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_videos_youtube_channel_parent_id_idx" ON "_pages_v_blocks_videos_youtube_channel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_videos_youtube_channel_path_idx" ON "_pages_v_blocks_videos_youtube_channel" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_videos_youtube_channel_locale_idx" ON "_pages_v_blocks_videos_youtube_channel" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_videos_youtube_channel_logo_idx" ON "_pages_v_blocks_videos_youtube_channel" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_videos_video_list_items_order_idx" ON "_pages_v_blocks_videos_video_list_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_videos_video_list_items_parent_id_idx" ON "_pages_v_blocks_videos_video_list_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_videos_video_list_items_locale_idx" ON "_pages_v_blocks_videos_video_list_items" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_videos_video_list_items_video_idx" ON "_pages_v_blocks_videos_video_list_items" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_videos_video_list_items_cover_idx" ON "_pages_v_blocks_videos_video_list_items" USING btree ("cover_id");
  CREATE INDEX "_pages_v_blocks_videos_video_list_order_idx" ON "_pages_v_blocks_videos_video_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_videos_video_list_parent_id_idx" ON "_pages_v_blocks_videos_video_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_videos_video_list_path_idx" ON "_pages_v_blocks_videos_video_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_videos_video_list_locale_idx" ON "_pages_v_blocks_videos_video_list" USING btree ("_locale");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version__order_idx" ON "_pages_v" USING btree ("version__order");
  CREATE INDEX "_pages_v_version_version_parent_idx" ON "_pages_v" USING btree ("version_parent_id");
  CREATE INDEX "_pages_v_version_version_placeholder_idx" ON "_pages_v" USING btree ("version_placeholder");
  CREATE INDEX "_pages_v_version_version_published_at_idx" ON "_pages_v" USING btree ("version_published_at");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v_locales" USING btree ("version_slug","_locale");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_locale_idx" ON "_pages_v_rels" USING btree ("locale");
  CREATE INDEX "_pages_v_rels_categories_id_idx" ON "_pages_v_rels" USING btree ("categories_id","locale");
  CREATE INDEX "_pages_v_rels_products_id_idx" ON "_pages_v_rels" USING btree ("products_id","locale");
  CREATE INDEX "_pages_v_rels_media_id_idx" ON "_pages_v_rels" USING btree ("media_id","locale");
  CREATE INDEX "posts_cover_idx" ON "posts" USING btree ("cover_id");
  CREATE INDEX "posts_published_at_idx" ON "posts" USING btree ("published_at");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "posts_slug_idx" ON "posts_locales" USING btree ("slug","_locale");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_categories_id_idx" ON "posts_rels" USING btree ("categories_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_cover_idx" ON "_posts_v" USING btree ("version_cover_id");
  CREATE INDEX "_posts_v_version_version_published_at_idx" ON "_posts_v" USING btree ("version_published_at");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v_locales" USING btree ("version_slug","_locale");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_categories_id_idx" ON "_posts_v_rels" USING btree ("categories_id");
  CREATE INDEX "categories__order_idx" ON "categories" USING btree ("_order");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "categories_slug_idx" ON "categories_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "categories_locales_locale_parent_id_unique" ON "categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "categories_locales_parent_id_idx" ON "categories_locales" USING btree ("_parent_id");
  CREATE INDEX "media_folder_idx" ON "media" USING btree ("folder_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumb_sizes_thumb_filename_idx" ON "media" USING btree ("sizes_thumb_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_wide_sizes_wide_filename_idx" ON "media" USING btree ("sizes_wide_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "products__order_idx" ON "products" USING btree ("_order");
  CREATE INDEX "products_image_idx" ON "products" USING btree ("image_id");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "products_slug_idx" ON "products_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "products_locales_locale_parent_id_unique" ON "products_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_locales_parent_id_idx" ON "products_locales" USING btree ("_parent_id");
  CREATE INDEX "product_variants__order_idx" ON "product_variants" USING btree ("_order");
  CREATE INDEX "product_variants_product_idx" ON "product_variants" USING btree ("product_id");
  CREATE INDEX "product_variants_image_idx" ON "product_variants" USING btree ("image_id");
  CREATE INDEX "product_variants_updated_at_idx" ON "product_variants" USING btree ("updated_at");
  CREATE INDEX "product_variants_created_at_idx" ON "product_variants" USING btree ("created_at");
  CREATE INDEX "dealers__order_idx" ON "dealers" USING btree ("_order");
  CREATE INDEX "dealers_province_idx" ON "dealers" USING btree ("province");
  CREATE INDEX "dealers_district_idx" ON "dealers" USING btree ("district");
  CREATE INDEX "dealers_image_idx" ON "dealers" USING btree ("image_id");
  CREATE INDEX "dealers_is_active_idx" ON "dealers" USING btree ("is_active");
  CREATE INDEX "dealers_updated_at_idx" ON "dealers" USING btree ("updated_at");
  CREATE INDEX "dealers_created_at_idx" ON "dealers" USING btree ("created_at");
  CREATE INDEX "certificates__order_idx" ON "certificates" USING btree ("_order");
  CREATE INDEX "certificates_image_idx" ON "certificates" USING btree ("image_id");
  CREATE INDEX "certificates_file_idx" ON "certificates" USING btree ("file_id");
  CREATE INDEX "certificates_updated_at_idx" ON "certificates" USING btree ("updated_at");
  CREATE INDEX "certificates_created_at_idx" ON "certificates" USING btree ("created_at");
  CREATE UNIQUE INDEX "certificates_locales_locale_parent_id_unique" ON "certificates_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "certificates_locales_parent_id_idx" ON "certificates_locales" USING btree ("_parent_id");
  CREATE INDEX "certificates_rels_order_idx" ON "certificates_rels" USING btree ("order");
  CREATE INDEX "certificates_rels_parent_idx" ON "certificates_rels" USING btree ("parent_id");
  CREATE INDEX "certificates_rels_path_idx" ON "certificates_rels" USING btree ("path");
  CREATE INDEX "certificates_rels_categories_id_idx" ON "certificates_rels" USING btree ("categories_id");
  CREATE INDEX "orders_items_order_idx" ON "orders_items" USING btree ("_order");
  CREATE INDEX "orders_items_parent_id_idx" ON "orders_items" USING btree ("_parent_id");
  CREATE INDEX "orders_items_variant_idx" ON "orders_items" USING btree ("variant_id");
  CREATE INDEX "orders_activity_order_idx" ON "orders_activity" USING btree ("_order");
  CREATE INDEX "orders_activity_parent_id_idx" ON "orders_activity" USING btree ("_parent_id");
  CREATE INDEX "orders_activity_user_idx" ON "orders_activity" USING btree ("user_id");
  CREATE UNIQUE INDEX "orders_number_idx" ON "orders" USING btree ("number");
  CREATE INDEX "orders_status_idx" ON "orders" USING btree ("status");
  CREATE INDEX "orders_dealer_idx" ON "orders" USING btree ("dealer_id");
  CREATE INDEX "orders_updated_at_idx" ON "orders" USING btree ("updated_at");
  CREATE INDEX "orders_created_at_idx" ON "orders" USING btree ("created_at");
  CREATE INDEX "forms_fields_options_order_idx" ON "forms_fields_options" USING btree ("_order");
  CREATE INDEX "forms_fields_options_parent_id_idx" ON "forms_fields_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "forms_fields_options_locales_locale_parent_id_unique" ON "forms_fields_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_fields_options_locales_parent_id_idx" ON "forms_fields_options_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_fields_order_idx" ON "forms_fields" USING btree ("_order");
  CREATE INDEX "forms_fields_parent_id_idx" ON "forms_fields" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "forms_fields_locales_locale_parent_id_unique" ON "forms_fields_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_fields_locales_parent_id_idx" ON "forms_fields_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "forms_key_idx" ON "forms" USING btree ("key");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE UNIQUE INDEX "forms_locales_locale_parent_id_unique" ON "forms_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_locales_parent_id_idx" ON "forms_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_texts_order_parent" ON "forms_texts" USING btree ("order","parent_id");
  CREATE UNIQUE INDEX "form_submissions_number_idx" ON "form_submissions" USING btree ("number");
  CREATE INDEX "form_submissions_form_idx" ON "form_submissions" USING btree ("form_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE INDEX "form_submissions_rels_order_idx" ON "form_submissions_rels" USING btree ("order");
  CREATE INDEX "form_submissions_rels_parent_idx" ON "form_submissions_rels" USING btree ("parent_id");
  CREATE INDEX "form_submissions_rels_path_idx" ON "form_submissions_rels" USING btree ("path");
  CREATE INDEX "form_submissions_rels_private_files_id_idx" ON "form_submissions_rels" USING btree ("private_files_id");
  CREATE INDEX "private_files_updated_at_idx" ON "private_files" USING btree ("updated_at");
  CREATE INDEX "private_files_created_at_idx" ON "private_files" USING btree ("created_at");
  CREATE UNIQUE INDEX "private_files_filename_idx" ON "private_files" USING btree ("filename");
  CREATE UNIQUE INDEX "subscribers_email_idx" ON "subscribers" USING btree ("email");
  CREATE INDEX "subscribers_unsubscribe_token_idx" ON "subscribers" USING btree ("unsubscribe_token");
  CREATE INDEX "subscribers_updated_at_idx" ON "subscribers" USING btree ("updated_at");
  CREATE INDEX "subscribers_created_at_idx" ON "subscribers" USING btree ("created_at");
  CREATE INDEX "users_roles_order_idx" ON "users_roles" USING btree ("order");
  CREATE INDEX "users_roles_parent_idx" ON "users_roles" USING btree ("parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_posts_id_idx" ON "redirects_rels" USING btree ("posts_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_folders_folder_type_order_idx" ON "payload_folders_folder_type" USING btree ("order");
  CREATE INDEX "payload_folders_folder_type_parent_idx" ON "payload_folders_folder_type" USING btree ("parent_id");
  CREATE INDEX "payload_folders_name_idx" ON "payload_folders" USING btree ("name");
  CREATE INDEX "payload_folders_folder_idx" ON "payload_folders" USING btree ("folder_id");
  CREATE INDEX "payload_folders_updated_at_idx" ON "payload_folders" USING btree ("updated_at");
  CREATE INDEX "payload_folders_created_at_idx" ON "payload_folders" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_product_variants_id_idx" ON "payload_locked_documents_rels" USING btree ("product_variants_id");
  CREATE INDEX "payload_locked_documents_rels_dealers_id_idx" ON "payload_locked_documents_rels" USING btree ("dealers_id");
  CREATE INDEX "payload_locked_documents_rels_certificates_id_idx" ON "payload_locked_documents_rels" USING btree ("certificates_id");
  CREATE INDEX "payload_locked_documents_rels_orders_id_idx" ON "payload_locked_documents_rels" USING btree ("orders_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_locked_documents_rels_private_files_id_idx" ON "payload_locked_documents_rels" USING btree ("private_files_id");
  CREATE INDEX "payload_locked_documents_rels_subscribers_id_idx" ON "payload_locked_documents_rels" USING btree ("subscribers_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_payload_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("payload_folders_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "menus_header_left_children_order_idx" ON "menus_header_left_children" USING btree ("_order");
  CREATE INDEX "menus_header_left_children_parent_id_idx" ON "menus_header_left_children" USING btree ("_parent_id");
  CREATE INDEX "menus_header_left_children_locale_idx" ON "menus_header_left_children" USING btree ("_locale");
  CREATE INDEX "menus_header_left_children_page_idx" ON "menus_header_left_children" USING btree ("page_id");
  CREATE INDEX "menus_header_left_order_idx" ON "menus_header_left" USING btree ("_order");
  CREATE INDEX "menus_header_left_parent_id_idx" ON "menus_header_left" USING btree ("_parent_id");
  CREATE INDEX "menus_header_left_locale_idx" ON "menus_header_left" USING btree ("_locale");
  CREATE INDEX "menus_header_left_page_idx" ON "menus_header_left" USING btree ("page_id");
  CREATE INDEX "menus_header_right_children_order_idx" ON "menus_header_right_children" USING btree ("_order");
  CREATE INDEX "menus_header_right_children_parent_id_idx" ON "menus_header_right_children" USING btree ("_parent_id");
  CREATE INDEX "menus_header_right_children_locale_idx" ON "menus_header_right_children" USING btree ("_locale");
  CREATE INDEX "menus_header_right_children_page_idx" ON "menus_header_right_children" USING btree ("page_id");
  CREATE INDEX "menus_header_right_order_idx" ON "menus_header_right" USING btree ("_order");
  CREATE INDEX "menus_header_right_parent_id_idx" ON "menus_header_right" USING btree ("_parent_id");
  CREATE INDEX "menus_header_right_locale_idx" ON "menus_header_right" USING btree ("_locale");
  CREATE INDEX "menus_header_right_page_idx" ON "menus_header_right" USING btree ("page_id");
  CREATE INDEX "menus_footer_order_idx" ON "menus_footer" USING btree ("_order");
  CREATE INDEX "menus_footer_parent_id_idx" ON "menus_footer" USING btree ("_parent_id");
  CREATE INDEX "menus_footer_locale_idx" ON "menus_footer" USING btree ("_locale");
  CREATE INDEX "menus_footer_page_idx" ON "menus_footer" USING btree ("page_id");
  CREATE INDEX "menus_law_order_idx" ON "menus_law" USING btree ("_order");
  CREATE INDEX "menus_law_parent_id_idx" ON "menus_law" USING btree ("_parent_id");
  CREATE INDEX "menus_law_locale_idx" ON "menus_law" USING btree ("_locale");
  CREATE INDEX "menus_law_page_idx" ON "menus_law" USING btree ("page_id");
  CREATE INDEX "settings_social_accounts_order_idx" ON "settings_social_accounts" USING btree ("_order");
  CREATE INDEX "settings_social_accounts_parent_id_idx" ON "settings_social_accounts" USING btree ("_parent_id");
  CREATE INDEX "settings_general_general_logo_idx" ON "settings" USING btree ("general_logo_id");
  CREATE INDEX "settings_general_general_favicon_idx" ON "settings" USING btree ("general_favicon_id");
  CREATE INDEX "settings_general_general_default_image_idx" ON "settings" USING btree ("general_default_image_id");
  CREATE INDEX "settings_seo_seo_og_image_idx" ON "settings" USING btree ("seo_og_image_id");
  CREATE UNIQUE INDEX "settings_locales_locale_parent_id_unique" ON "settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "settings_locales_parent_id_idx" ON "settings_locales" USING btree ("_parent_id");
  CREATE INDEX "settings_texts_order_parent" ON "settings_texts" USING btree ("order","parent_id");
  CREATE INDEX "settings_texts_locale_parent" ON "settings_texts" USING btree ("locale","parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_general_page_hero" CASCADE;
  DROP TABLE "pages_blocks_general_rich_text" CASCADE;
  DROP TABLE "pages_blocks_general_image" CASCADE;
  DROP TABLE "pages_blocks_general_faq_items" CASCADE;
  DROP TABLE "pages_blocks_general_faq" CASCADE;
  DROP TABLE "pages_blocks_general_news" CASCADE;
  DROP TABLE "pages_blocks_general_post_list" CASCADE;
  DROP TABLE "pages_blocks_general_certificate_list" CASCADE;
  DROP TABLE "pages_blocks_home_hero_slider_slides" CASCADE;
  DROP TABLE "pages_blocks_home_hero_slider" CASCADE;
  DROP TABLE "pages_blocks_home_best_sellers" CASCADE;
  DROP TABLE "pages_blocks_home_franchising" CASCADE;
  DROP TABLE "pages_blocks_home_story_slides" CASCADE;
  DROP TABLE "pages_blocks_home_story" CASCADE;
  DROP TABLE "pages_blocks_home_visit" CASCADE;
  DROP TABLE "pages_blocks_home_dealers" CASCADE;
  DROP TABLE "pages_blocks_about_us_video" CASCADE;
  DROP TABLE "pages_blocks_about_us_story" CASCADE;
  DROP TABLE "pages_blocks_about_us_features_cards" CASCADE;
  DROP TABLE "pages_blocks_about_us_features" CASCADE;
  DROP TABLE "pages_blocks_about_us_vision" CASCADE;
  DROP TABLE "pages_blocks_about_us_history_items" CASCADE;
  DROP TABLE "pages_blocks_about_us_history" CASCADE;
  DROP TABLE "pages_blocks_franchising_intro" CASCADE;
  DROP TABLE "pages_blocks_franchising_process_steps" CASCADE;
  DROP TABLE "pages_blocks_franchising_process" CASCADE;
  DROP TABLE "pages_blocks_franchising_application_form" CASCADE;
  DROP TABLE "pages_blocks_franchising_concept_slider_slides" CASCADE;
  DROP TABLE "pages_blocks_franchising_concept_slider" CASCADE;
  DROP TABLE "pages_blocks_career_positions_positions" CASCADE;
  DROP TABLE "pages_blocks_career_positions" CASCADE;
  DROP TABLE "pages_blocks_contact_main" CASCADE;
  DROP TABLE "pages_nutrition_rows" CASCADE;
  DROP TABLE "nutrition_products" CASCADE;
  DROP TABLE "nutrition" CASCADE;
  DROP TABLE "pages_blocks_pastry_order_steps_steps" CASCADE;
  DROP TABLE "pages_blocks_pastry_order_steps" CASCADE;
  DROP TABLE "pages_blocks_pastry_order_products" CASCADE;
  DROP TABLE "pages_blocks_pastry_break_hero_catalogs" CASCADE;
  DROP TABLE "pages_blocks_pastry_break_hero" CASCADE;
  DROP TABLE "pages_blocks_pastry_break_story" CASCADE;
  DROP TABLE "pages_blocks_pastry_break_gallery" CASCADE;
  DROP TABLE "pages_blocks_pastry_break_video" CASCADE;
  DROP TABLE "pages_blocks_pastry_break_social" CASCADE;
  DROP TABLE "facilities_items" CASCADE;
  DROP TABLE "facilities" CASCADE;
  DROP TABLE "pages_blocks_videos_youtube_channel_stats" CASCADE;
  DROP TABLE "pages_blocks_videos_youtube_channel" CASCADE;
  DROP TABLE "pages_blocks_videos_video_list_items" CASCADE;
  DROP TABLE "pages_blocks_videos_video_list" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_general_page_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_general_rich_text" CASCADE;
  DROP TABLE "_pages_v_blocks_general_image" CASCADE;
  DROP TABLE "_pages_v_blocks_general_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_general_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_general_news" CASCADE;
  DROP TABLE "_pages_v_blocks_general_post_list" CASCADE;
  DROP TABLE "_pages_v_blocks_general_certificate_list" CASCADE;
  DROP TABLE "_pages_v_blocks_home_hero_slider_slides" CASCADE;
  DROP TABLE "_pages_v_blocks_home_hero_slider" CASCADE;
  DROP TABLE "_pages_v_blocks_home_best_sellers" CASCADE;
  DROP TABLE "_pages_v_blocks_home_franchising" CASCADE;
  DROP TABLE "_pages_v_blocks_home_story_slides" CASCADE;
  DROP TABLE "_pages_v_blocks_home_story" CASCADE;
  DROP TABLE "_pages_v_blocks_home_visit" CASCADE;
  DROP TABLE "_pages_v_blocks_home_dealers" CASCADE;
  DROP TABLE "_pages_v_blocks_about_us_video" CASCADE;
  DROP TABLE "_pages_v_blocks_about_us_story" CASCADE;
  DROP TABLE "_pages_v_blocks_about_us_features_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_about_us_features" CASCADE;
  DROP TABLE "_pages_v_blocks_about_us_vision" CASCADE;
  DROP TABLE "_pages_v_blocks_about_us_history_items" CASCADE;
  DROP TABLE "_pages_v_blocks_about_us_history" CASCADE;
  DROP TABLE "_pages_v_blocks_franchising_intro" CASCADE;
  DROP TABLE "_pages_v_blocks_franchising_process_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_franchising_process" CASCADE;
  DROP TABLE "_pages_v_blocks_franchising_application_form" CASCADE;
  DROP TABLE "_pages_v_blocks_franchising_concept_slider_slides" CASCADE;
  DROP TABLE "_pages_v_blocks_franchising_concept_slider" CASCADE;
  DROP TABLE "_pages_v_blocks_career_positions_positions" CASCADE;
  DROP TABLE "_pages_v_blocks_career_positions" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_main" CASCADE;
  DROP TABLE "_pages_nutrition_rows_v" CASCADE;
  DROP TABLE "_nutrition_v_products" CASCADE;
  DROP TABLE "_nutrition_v" CASCADE;
  DROP TABLE "_pages_v_blocks_pastry_order_steps_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_pastry_order_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_pastry_order_products" CASCADE;
  DROP TABLE "_pages_v_blocks_pastry_break_hero_catalogs" CASCADE;
  DROP TABLE "_pages_v_blocks_pastry_break_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_pastry_break_story" CASCADE;
  DROP TABLE "_pages_v_blocks_pastry_break_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_pastry_break_video" CASCADE;
  DROP TABLE "_pages_v_blocks_pastry_break_social" CASCADE;
  DROP TABLE "_facilities_v_items" CASCADE;
  DROP TABLE "_facilities_v" CASCADE;
  DROP TABLE "_pages_v_blocks_videos_youtube_channel_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_videos_youtube_channel" CASCADE;
  DROP TABLE "_pages_v_blocks_videos_video_list_items" CASCADE;
  DROP TABLE "_pages_v_blocks_videos_video_list" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "categories_locales" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "products_locales" CASCADE;
  DROP TABLE "product_variants" CASCADE;
  DROP TABLE "dealers" CASCADE;
  DROP TABLE "certificates" CASCADE;
  DROP TABLE "certificates_locales" CASCADE;
  DROP TABLE "certificates_rels" CASCADE;
  DROP TABLE "orders_items" CASCADE;
  DROP TABLE "orders_activity" CASCADE;
  DROP TABLE "orders" CASCADE;
  DROP TABLE "forms_fields_options" CASCADE;
  DROP TABLE "forms_fields_options_locales" CASCADE;
  DROP TABLE "forms_fields" CASCADE;
  DROP TABLE "forms_fields_locales" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "forms_locales" CASCADE;
  DROP TABLE "forms_texts" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "form_submissions_rels" CASCADE;
  DROP TABLE "private_files" CASCADE;
  DROP TABLE "subscribers" CASCADE;
  DROP TABLE "users_roles" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_folders_folder_type" CASCADE;
  DROP TABLE "payload_folders" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "menus_header_left_children" CASCADE;
  DROP TABLE "menus_header_left" CASCADE;
  DROP TABLE "menus_header_right_children" CASCADE;
  DROP TABLE "menus_header_right" CASCADE;
  DROP TABLE "menus_footer" CASCADE;
  DROP TABLE "menus_law" CASCADE;
  DROP TABLE "menus" CASCADE;
  DROP TABLE "settings_social_accounts" CASCADE;
  DROP TABLE "settings" CASCADE;
  DROP TABLE "settings_locales" CASCADE;
  DROP TABLE "settings_texts" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_pages_blocks_general_news_button_target";
  DROP TYPE "public"."enum_pages_blocks_home_best_sellers_button_target";
  DROP TYPE "public"."enum_pages_blocks_home_franchising_button_target";
  DROP TYPE "public"."enum_pages_blocks_home_story_button_target";
  DROP TYPE "public"."enum_pages_blocks_home_visit_button_target";
  DROP TYPE "public"."enum_pages_blocks_about_us_features_cards_style";
  DROP TYPE "public"."enum_pages_blocks_videos_youtube_channel_button_target";
  DROP TYPE "public"."enum_pages_blocks_videos_video_list_items_type";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_general_news_button_target";
  DROP TYPE "public"."enum__pages_v_blocks_home_best_sellers_button_target";
  DROP TYPE "public"."enum__pages_v_blocks_home_franchising_button_target";
  DROP TYPE "public"."enum__pages_v_blocks_home_story_button_target";
  DROP TYPE "public"."enum__pages_v_blocks_home_visit_button_target";
  DROP TYPE "public"."enum__pages_v_blocks_about_us_features_cards_style";
  DROP TYPE "public"."enum__pages_v_blocks_videos_youtube_channel_button_target";
  DROP TYPE "public"."enum__pages_v_blocks_videos_video_list_items_type";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum__posts_v_published_locale";
  DROP TYPE "public"."enum_categories_type";
  DROP TYPE "public"."enum_product_variants_type";
  DROP TYPE "public"."enum_orders_activity_from_status";
  DROP TYPE "public"."enum_orders_activity_to_status";
  DROP TYPE "public"."enum_orders_status";
  DROP TYPE "public"."enum_forms_fields_type";
  DROP TYPE "public"."enum_forms_fields_width";
  DROP TYPE "public"."enum_forms_fields_show_when_operator";
  DROP TYPE "public"."enum_form_submissions_status";
  DROP TYPE "public"."enum_users_roles";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_redirects_type";
  DROP TYPE "public"."enum_payload_folders_folder_type";
  DROP TYPE "public"."enum_settings_social_accounts_platform";
  DROP TYPE "public"."enum_settings_cookie_privacy_policy_target";
  DROP TYPE "public"."enum_settings_cookie_cookie_policy_target";`)
}
