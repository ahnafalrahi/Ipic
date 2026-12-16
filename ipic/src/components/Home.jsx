import React from 'react'
import ImageUpload from './ImageUpload'
import ImagePreview from './ImagePreview'
import {useState} from 'react'
import { enhancedImageApi } from '../utils/enhanceImageAPI'


const Home = () => {
    const [uploadedImage, setUploadedImage] = useState(null)
    const [enhancedImage, setEnhancedImage] = useState(null)
    const [loading, setLoading] = useState(false)


    const UploadImageHandler = async (file) => {
        setUploadedImage(URL.createObjectURL(file))
        setLoading(true);

        try {
            const enchanedURL = await enhancedImageApi(file)
            setEnhancedImage(enchanedURL);
            setLoading(false);

            //code that may throw an error

        }
        
        catch (error) {
            console.log(error);
            // alert('An error occurred while processing the image. Please try again.');

            //code that handles the error
        }
        

    }

    // console.log(enhancedImage.image);





  return (
    <>
        <ImageUpload UploadImageHandler={UploadImageHandler} />

        <ImagePreview

         loading={loading} 
         uploadedImage={uploadedImage}
         enhancedImage={enhancedImage?.image}
         
          />


        </>
  )
}

export default Home