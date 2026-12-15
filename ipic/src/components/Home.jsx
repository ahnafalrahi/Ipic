import React from 'react'
import ImageUpload from './ImageUpload'
import ImagePreview from './ImagePreview'

const Home = () => {
    const [uploadedImage, setUploadedImage] = React.useState(null)
    const [enhancedImage, setEnhancedImage] = React.useState(null)
    const [loading, setLoading] = React.useState(false)
    const UploadImageHandler = async (file) => {
        setUploadedImage(URL.createObjectURL(file))
        setLoading(true);

        try {
            const enchanedURL = await enhancedImageApi(file)
            setEnhancedImage(enchanedURL);
            setLoading(false);

            //code that may throw an error

        }catch (error) {
            setLoading(false);
            alert('An error occurred while processing the image. Please try again.');

            //code that handles the error
        }
        

    }
  return (
    <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <ImageUpload UploadImageHandler={UploadImageHandler} />
        <ImagePreview loading={loading} uploadedImage={uploadedImage}
         enhancedImage={enhancedImage} />


        </div>
  )
}

export default Home