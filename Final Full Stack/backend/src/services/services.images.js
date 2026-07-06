const {ImageKit} = require('@imagekit/nodejs');
 
const imagekit = new ImageKit({
    privateKey:"private_EDu6Y7dy4+b0Fz/XRaIton3WIF4="
});
 
async function uploadFile(buffer){
    const result = await imagekit.files.upload({
        file:buffer.toString("base64"),
        fileName:"imagekit.jpg"
    });
 
    return result;
}
 
module.exports = uploadFile;
