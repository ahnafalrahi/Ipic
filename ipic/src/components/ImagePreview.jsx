import Loading from './Loading'
const ImagePreview = (props) => {
  return (
    <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl bg-white shadow-lg rounded-2xl p-4">
        <div className="bg-white shadow-lg rounded-2xl overflow-hidden p-4">
            <h2 className="text-lg font-bold text-gray-700">Image original</h2>
            
            {props.uploadedImage ? (
                <img src={props.uploadedImage} alt="Uploaded" className="max-w-full h-auto rounded-lg object-cover" />
            ) : (
                <div className="flex justify-content items-center mt-4">
                    No image uploaded yet
                </div>
            )}


        </div>


        <div className="bg-blue-100 shadow-lg rounded-2xl p-4">
            {props.enhacned && !props.loading && (
                 <img src={props.enhancedImage} alt="Enhanced" className="max-w-full h-auto rounded-lg object-cover" />
                )}

            {props.loading && (
                <div className="flex justify-content items-center mt-4">
                    <Loading /> 
                </div>
            )}
            <h2 className="text-lg font-bold text-gray-700">Image processed</h2>
          
        </div>
    </div>
  )
}

export default ImagePreview