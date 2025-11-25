import config from 'config';
export const getObjectUri = (filename: string): string => {
  const bucket = String(config.get('aws.bucket'));
  const region = String(config.get('aws.region'));
  const imageFolderPath = String(config.get('aws.imagePath'));

  return `https://${bucket}.s3.${region}.amazonaws.com/${imageFolderPath}/${filename}`;
};
