import React from 'react'

const ImageUpload = (props) => {
    const ShowImageHandler = (event) => {
        const file = event.target.files[0]
        if (file) {
            props.UploadImageHandler(file)
        }

        event.target.files[0] && console.log(event.target.files[0])
    }

  return (
    <div className="mb-4 shadow-lg rounded-2xl p-4 w-full max-w-md bg-blue-100 pt-4 ">
      <label
       htmlFor="image-upload"
        className=" block text-gray-900 font-bold mb-2 w-full text-center cursor-pointer
        hover:bg-blue-300 shadow-lg transition-colors duration-300 rounded-lg p-4 border-dashed border-2 border-gray-400">
            <input type="file" id="image-upload" accept="image/*" className="hidden" 
            onChange={ShowImageHandler}/>
            <p>Upload Image</p>
      </label>
    
    </div>
  )
}

export default ImageUpload