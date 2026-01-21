import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';

let s3Client;

const getS3Client = () => {
    if (!s3Client) {
        if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
            console.error('❌ Error: AWS Credentials missing in environment variables');
        }
        
        s3Client = new S3Client({
            region: process.env.AWS_REGION,
            credentials: {
                accessKeyId: process.env.AWS_ACCESS_KEY_ID,
                secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
            }
        });
    }
    return s3Client;
};

export const uploadFileToS3 = async (file) => {
    const fileExtension = path.extname(file.originalname);
    const fileName = `${uuidv4()}${fileExtension}`;
    const bucketName = process.env.AWS_BUCKET_NAME;

    const params = {
        Bucket: bucketName,
        Key: `products/${fileName}`,
        Body: file.buffer,
        ContentType: file.mimetype,
        // Eliminamos ACL public-read si el bucket tiene bloqueo de acceso público activado
        // ACL: 'public-read' 
    };

    try {
        const client = getS3Client();
        const command = new PutObjectCommand(params);
        await client.send(command);
        
        // Retornamos la URL pública (Asumiendo que el bucket es público o tiene una política que permite lectura)
        return `https://${bucketName}.s3.${process.env.AWS_REGION}.amazonaws.com/products/${fileName}`;
    } catch (error) {
        console.error('Error uploading to S3:', error);
        throw new Error('Error al subir el archivo a S3');
    }
};
