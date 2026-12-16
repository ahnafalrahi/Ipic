import axios from 'axios';
const ApiKey = 'wx293sz6xic4cfxb5'; // Replace with your actual API key
const ApiEndpoint = 'https://techhk.aoscdn.com'; // Replace with the actual API endpoint

export const enhancedImageApi = async (file) => {
   
    try{
        // const taskid = await uploadImageApi(file);
        const taskid = await uploadImageApi(file);
        console.log("image uploaded successfully", taskid);

        

        const enhancedImagData = await pollEnhancedImageApi(taskid);
        console.log("enhancedImagData", enhancedImagData);
        return enhancedImagData


         //polling until the task is completed


    }catch (error) {
        console.log("error in enhancedImageApi", error.message);
    }
    
};



const uploadImageApi = async (file) => {
    const formData = new FormData();
    formData.append('image_file', file);


   const { data } = await axios.post
   (`${ApiEndpoint}/api/tasks/visual/scale`, formData ,
    {
        headers: {
            'Content-Type': 'multipart/form-data',
            'X-API-KEY': ApiKey
            
        }
    })


    if (!data?.data?.task_id) {
        throw new Error('Invalid response from the server');
    }
    return data.data.task_id;
    
}


const pollEnhancedImageApi = async (taskId , retries = 0) => {
    const result = await getEnhancedImageApi(taskId);


    if (result.state === 4) {
        console.log("processing");


    if (retries >= 10) {
            throw new Error('Max retries exceeded');
        }
    
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Wait for 2 seconds before retrying
        return pollEnhancedImageApi(taskId, retries + 1);
    
    
    }
    console.log("enhanced image url", result);
    return result;
      
}



const getEnhancedImageApi = async (taskId) => {
    const { data } = await axios.get
    (`${ApiEndpoint}/api/tasks/visual/scale/${taskId}`, {
        headers: {
            'X-API-KEY': ApiKey,
        }
    })
    if (!data?.data) {
        throw new Error('Invalid response from the server');
    }
    return data.data;
}