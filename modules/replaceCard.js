module.exports = (data , template)=>{
    let result =  template.replaceAll("{%IMAGE_URL%}" , data.image_url)
    .replaceAll("{%NAME%}" , data.name)
    .replaceAll("{%PRICE%}" , data.price)
    .replaceAll("{%ID%}" , data.id)
    .replaceAll("{%DESCRIPTION%}" , data.description);

    return result;
}