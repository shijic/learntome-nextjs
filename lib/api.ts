export interface Category {
  id: number;
  parent_id: number | null;
  slug: string;
  name: string;
  published_course_count: number;
}

export interface ApiCourse {
  id: number;
  slug: string;
  title: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  language: string;
  thumbnail_url: string;
  price: string;
  instructor: { id: number; username: string };
  rating_avg: number;
  reviews_count: number;
  enrollments_count: number;
}

export interface CoursesResponse {
  data: ApiCourse[];
  meta?: { total?: number; current_page?: number; last_page?: number };
}

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8000';

export function absoluteUrl(path: string): string {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

export interface Instructor {
  id: number;
  username: string;
  email: string;
  total_courses_published: number;
  total_students_enrolled: number;
}

export async function fetchInstructors(): Promise<Instructor[]> {
  const res = await fetch(`${API_BASE_URL}/api/v1/instructors`, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch instructors: ${res.status}`);
  }
  const json = (await res.json()) as { data?: Instructor[] };
  return json.data ?? [];
}

export async function fetchCategories(): Promise<Category[]> {
  const res = await fetch(`${API_BASE_URL}/api/v1/categories`, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch categories: ${res.status}`);
  }
  const json = (await res.json()) as { data?: Category[] };
  return json.data ?? [];
}

export async function fetchCourses(): Promise<CoursesResponse> {
  const res = await fetch(`${API_BASE_URL}/api/v1/courses`, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch courses: ${res.status}`);
  }
  return (await res.json()) as CoursesResponse;
}

export interface LessonResource {
  id: number;
  mime_type: string;
  url: string;
}

export interface CourseLesson {
  id: number;
  title: string;
  order_index: number;
  type: 'text' | 'video';
  is_preview: boolean;
  duration_seconds: number;
  resources: LessonResource[];
}

export interface CourseSection {
  id: number;
  title: string;
  order_index: number;
  lessons: CourseLesson[];
}

export interface CourseTag {
  id: number;
  slug: string;
  name: string;
}

export interface CourseCategoryRef {
  id: number;
  slug: string;
  name: string;
  is_primary: boolean;
}

export interface ApiCourseDetail {
  id: number;
  slug: string;
  price: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  language: string;
  thumbnail_url: string;
  rating_avg: number;
  reviews_count: number;
  enrollments_count: number;
  instructor: { id: number; username: string };
  sections: CourseSection[];
  tags: CourseTag[];
  categories: CourseCategoryRef[];
}

export async function fetchCourse(id: number): Promise<ApiCourseDetail> {
  const res = await fetch(`${API_BASE_URL}/api/v1/courses/${id}`, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch course ${id}: ${res.status}`);
  }
  const json = (await res.json()) as { data: ApiCourseDetail };
  return json.data;
}

export async function fetchCoursesByCategory(
  categoryId: number,
  page = 1,
  perPage = 12
): Promise<CoursesResponse> {
  const url = `${API_BASE_URL}/api/v1/categories/${categoryId}/courses?page=${page}&per_page=${perPage}`;
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch courses for category ${categoryId}: ${res.status}`);
  }
  return (await res.json()) as CoursesResponse;
}
