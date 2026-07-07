import app from "../server";

export default (req: any, res: any) => {
  // If Vercel has already parsed the body, attach it to req.body so Express uses it directly
  if (req.body && typeof req.body === 'object') {
    req._body = true; // Tell Express body-parser not to parse again
  }
  return app(req, res);
};

