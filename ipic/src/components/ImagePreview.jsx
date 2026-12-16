import Loading from './Loading'
const ImagePreview = (props) => {
  return (
    <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl bg-white shadow-lg rounded-2xl p-4">
        <div className="bg-white shadow-lg rounded-2xl overflow-hidden p-4">

            <h2 className="text-lg font-bold text-gray-700">Image original</h2>
            
            {props.uploadedImage ? (
                <img src={props.uploadedImage} alt="" className="max-w-full h-full object-cover" />
            ) : (

                <div className="flex justify-content items-center mt-4">
                    No image uploaded yet
                </div>
            )}


        </div>



 
        <div className="bg-blue-100 shadow-lg rounded-2xl p-4">
            <h2 className="text-lg font-bold text-gray-700">Image processed</h2>
            {props.enhancedImage && !props.loading && (
                <>
                  <img src={props.enhancedImage} alt="Enhanced" className="max-w-full h-auto rounded-lg object-cover" />
                 <a
            href={props.enhancedImage}
            download="enhanced-image.png"
            className="inline-block mt-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-2 rounded-xl transition duration-200">
            Download Image
        </a>
                </>
               



                 
                )}

            {props.loading && (
                <div className="flex justify-content items-center mt-4">
                    <Loading /> 
                </div>
            )}



        </div>
    </div>
  )
}

export default ImagePreview