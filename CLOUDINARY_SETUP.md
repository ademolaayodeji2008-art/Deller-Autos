# Cloudinary Integration Setup Guide

## Step 1: Get Cloudinary Credentials

1. Go to your Cloudinary Dashboard: https://console.cloudinary.com/
2. Find these values:
   - **Cloud Name** (visible on dashboard)
   - **API Key** 
   - **API Secret**

## Step 2: Update Environment Variables

Add these to your `server/.env` file:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name_here
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here
```

## Step 3: Install Dependencies

In the `server` folder, run:

```powershell
cd server
npm install cloudinary multer-storage-cloudinary
```

## Step 4: Update Render Environment Variables

Go to your Render dashboard:
1. Click on your backend service (deller-autos)
2. Go to "Environment"
3. Add these three new variables:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

## Step 5: Deploy to Render

Commit and push your changes:

```powershell
git add .
git commit -m "Add Cloudinary integration for persistent image storage"
git push
```

Render will automatically redeploy.

## What Changed?

### Backend:
- ✅ Created `middleware/cloudinaryUpload.js` - handles uploads to Cloudinary
- ✅ Updated `routes/cars.js` - uses Cloudinary upload middleware
- ✅ Images now stored in Cloudinary's `deller-autos` folder
- ✅ Images automatically resized to max 1200x900px
- ✅ 5MB file size limit

### Frontend:
- ✅ Updated `imageHelper.js` - handles both Cloudinary URLs and old paths
- ✅ No other changes needed!

## Benefits:

1. **Persistent Storage** - Images survive server restarts
2. **Fast CDN Delivery** - Cloudinary's global CDN
3. **Automatic Optimization** - Images compressed and optimized
4. **Free Tier** - 25GB storage, 25GB bandwidth/month

## Testing:

1. After deployment, go to admin panel
2. Add a new car with images
3. Images will upload to Cloudinary
4. Restart the Render backend
5. Images will still be there!

## Cloudinary Dashboard:

View all uploaded images at:
https://console.cloudinary.com/console/c-{your_cloud_name}/media_library/folders/deller-autos
