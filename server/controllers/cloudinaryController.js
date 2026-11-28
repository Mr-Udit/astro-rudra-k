import { v2 as cloudinary } from "cloudinary";

/*
  CLOUDINARY SERVICE — HIGH TRAFFIC OPTIMIZED

  Key improvements:
  - dotenv loaded once globally (never here)
  - fail-fast env validation
  - single Cloudinary client instance
  - zero per-request configuration
  - no console logging on hot paths
*/

// ------------------------------------------------------------------
// ENV VALIDATION (BOOT TIME)
// ------------------------------------------------------------------

const {
  CLOUD_NAME,
  API_KEY,
  API_SECRET
} = process.env;

if (!CLOUD_NAME || !API_KEY || !API_SECRET) {
  throw new Error(
    "Cloudinary env vars missing: CLOUD_NAME, API_KEY, API_SECRET"
  );
}

// ------------------------------------------------------------------
// SINGLE CONFIGURATION INSTANCE
// ------------------------------------------------------------------

cloudinary.config({
  cloud_name: CLOUD_NAME,
  api_key: API_KEY,
  api_secret: API_SECRET
});

// ------------------------------------------------------------------
// SIGNED UPLOAD SIGNATURE
// ------------------------------------------------------------------

export const getUploadSignature = (req, res) => {
  const timestamp = Math.floor(Date.now() / 1000);
  const role = req.user?.role;

  // Scope signatures by role: astrologers → astrologer-profile, users → user-avatar
  const folder = role === 'astrologer' ? 'astro-rudra-k/astrologers' : 'astro-rudra-k/users';
  const allowedFormats = ['jpg', 'jpeg', 'png', 'webp'];
  const maxFileSize = 5 * 1024 * 1024; // 5MB

  const params = {
    timestamp,
    folder,
    allowed_formats: allowedFormats.join(','),
    max_file_size: maxFileSize,
    // Optional: use upload preset if configured
    // upload_preset: role === 'astrologer' ? 'astro-profile' : 'user-avatar',
  };

  const signature = cloudinary.utils.api_sign_request(
    params,
    API_SECRET
  );

  return res.json({
    ok: true,
    data: {
      timestamp,
      signature,
      cloudName: CLOUD_NAME,
      apiKey: API_KEY,
      folder,
      allowedFormats,
      maxFileSize,
    }
  });
};
