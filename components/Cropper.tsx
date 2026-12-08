import { Button } from "@base-ui/react";
import { useState } from "react";
import Cropper, { Area } from "react-easy-crop";

export default function CropperComponent({
    image,
    onSave,
}: {
    image: string;
    onSave: (croppedPixels: Area) => void;
}) {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area>();

    function onCropComplete(croppedArea: Area, croppedAreaPixels: Area) {
        setCroppedAreaPixels(croppedAreaPixels);
    }

    return (
        <div className="">
            <div style={{ position: "relative", width: 400, height: 300 }}>
                <Cropper
                    image={image}
                    crop={crop}
                    zoom={zoom}
                    aspect={4 / 5}
                    onCropChange={setCrop}
                    onCropComplete={onCropComplete}
                    onZoomChange={setZoom}
                />
            </div>
            <div>
                <Button
                    className="flex items-center gap-2 rounded-xl bg-[#20221f] px-5 py-2.5 text-xs font-medium text-white disabled:opacity-60 mt-5 cursor-pointer"
                    type="button"
                    onClick={() => onSave(croppedAreaPixels!)}
                >
                    Save cropped image
                </Button>
            </div>
        </div>
    );
}
