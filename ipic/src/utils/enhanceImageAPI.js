const ApiKey = 'wx293sz6xic4cfxb5'; // Replace with your actual API key
const ApiEndpoint = 'https://techhk.aoscdn.com'; // Replace with the actual API endpoint

const enhancedImageApi = async (file) => {
   
    try{
        // const taskid = await uploadImageApi(file);

        const enhancedImagData = await getEnhancedImageApi(taskid);
        // return enhancedImagData;

    }catch (error) {
        throw new Error('Failed to enhance image', error.message);
    }
    
}



const uploadImageApi = async (file) => {
    const formData = new FormData();
    formData.append('image_file', file);


   const { data } = await axios.post(`${ApiEndpoint}/api/tasks/visual/scale`, formData ,{
        headers: {
            'X-API-KEY': ApiKey,
            'Content-Type': 'multipart/form-data'
        }
    })
    if (!data || !data.task_id) {
        throw new Error('Invalid response from the server');
    }
    return data.data.task_id;
}
const getEnhancedImageApi = async (taskId) => {
    const { data } = await axios.get(`${ApiEndpoint}/api/tasks/visual/scale/${taskId}`, {
        headers: {
            'X-API-KEY': ApiKey,
        }
    })
}