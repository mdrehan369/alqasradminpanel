import { Area } from "react-easy-crop";

function createImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.addEventListener("load", () => resolve(image));
        image.addEventListener("error", (error) => reject(error));
        // Needed if cropping an image hosted on an external URL/CDN
        image.setAttribute("crossOrigin", "anonymous");
        image.src = url;
    });
}

export default async function getCroppedImg(
    imageSrc: string,
    pixelCrop: Area,
    fileName = "product-image.webp",
): Promise<File> {
    const image = await createImage(imageSrc);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) {
        throw new Error("Could not get canvas context");
    }

    // Set canvas dimensions to match the exact cropped pixel size
    canvas.width = pixelCrop.width;
    canvas.height = pixelCrop.height;

    // Draw the cropped slice of the source image onto the canvas
    ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height,
    );

    // Convert canvas to a Blob, then wrap it in a standard File object
    return new Promise((resolve, reject) => {
        canvas.toBlob(
            (blob) => {
                if (!blob) {
                    reject(new Error("Canvas is empty"));
                    return;
                }
                const file = new File([blob], fileName, {
                    type: "image/webp",
                    lastModified: Date.now(),
                });
                resolve(file);
            },
            "image/webp",
            0.9, // Quality (0 to 1)
        );
    });
}
