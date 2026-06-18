export const QUEUE_NAMES = {
  EMAIL: 'email-queue',
  VIDEO_PROCESSING: 'video-processing-queue',
  CERTIFICATE_GENERATION: 'certificate-generation-queue',
  NOTIFICATIONS: 'notifications-queue',
} as const;

export const JOB_NAMES = {
  SEND_EMAIL: 'send-email',
  PROCESS_VIDEO: 'process-video',
  GENERATE_CERTIFICATE: 'generate-certificate',
  DISPATCH_NOTIFICATION: 'dispatch-notification',
  SCHEDULED_NOTIFICATION: 'scheduled-notification',
} as const;

export const CACHE_KEYS = {
  COURSE_DETAIL: (id: string) => `course:${id}`,
  COURSE_LIST: (hash: string) => `course-list:${hash}`,
  USER_PROFILE: (id: string) => `user-profile:${id}`,
  PLATFORM_SETTINGS: 'platform-settings',
};

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

export const S3_PREFIXES = {
  VIDEOS: 'videos',
  THUMBNAILS: 'thumbnails',
  SUBMISSIONS: 'submissions',
  CERTIFICATES: 'certificates',
} as const;
