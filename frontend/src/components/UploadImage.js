import { useState } from "react";

function UploadImage() {
    const [image, setImage] = useState("");
    const [images, setImages] = useState([]);

    const handleUpload = () => {
        if (!image) return;

        setImages([...images, image]); // just store URL
        setImage("");
    };

    return (
        <div>
            <h3>Upload Property Images</h3>

            <input
                type="text"
                placeholder="Paste image URL"
                value={image}
                onChange={(e) => setImage(e.target.value)}
            />

            <button onClick={handleUpload}>Upload</button>

            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                {images.map((img, index) => (
                    <img key={index} src={img} alt="property" width="150" />
                ))}
            </div>
        </div>
    );
}

export default UploadImage;