import { registerAs } from '@nestjs/config';

export default registerAs('aws', () => ({
  region: process.env.AWS_REGION ?? 'us-east-1',
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  s3BucketName: process.env.AWS_S3_BUCKET_NAME,
  videoPrefix: process.env.AWS_S3_VIDEO_PREFIX ?? 'videos',
  thumbnailPrefix: process.env.AWS_S3_THUMBNAIL_PREFIX ?? 'thumbnails',
  submissionPrefix: process.env.AWS_S3_SUBMISSION_PREFIX ?? 'submissions',
  certificatePrefix: process.env.AWS_S3_CERTIFICATE_PREFIX ?? 'certificates',
  presignedUrlExpirySeconds: parseInt(
    process.env.AWS_S3_PRESIGNED_URL_EXPIRY_SECONDS ?? '900',
    10,
  ),
  cloudFrontDomain: process.env.AWS_CLOUDFRONT_DOMAIN,
}));
