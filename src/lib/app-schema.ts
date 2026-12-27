import { googlePlayUrl } from "./google-play";

const app = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "LatteArtist",
    description: "A practice journal for real latte art pours.",
    applicationCategory: "LifestyleApplication",
};

export const iphoneAppSchema = {
    ...app,
    operatingSystem: "iOS 18.0 or later",
    installUrl: "https://apps.apple.com/app/id6744374882",
};

export const androidAppSchema = {
    ...app,
    operatingSystem: "Android 10 or later",
    installUrl: googlePlayUrl,
};
