import express, {Request, Response , NextFunction} from 'express';
import { getShortUrl, createShortUrl } from '../services/urlService';

const app = express();
app.use(express.json());

const CreateShortUrl = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { originalUrl } = req.body;
        const shortUrl = await createShortUrl(originalUrl);
        res.status(201).json({ shortUrl });
    } catch (error) {
        next(error);
    }
};
