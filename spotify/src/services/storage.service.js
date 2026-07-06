const { default: ImageKit } = require('@imagekit/nodejs');
const imagekit = require('@imagekit/nodejs');


const imageKitClient = new ImageKit({
    privateKey:process.env.IMAGE_KIT_URI
});

async function uploadFile(file){
    const result = await imageKitClient.files.upload({
        file,
        fileName:"music_"+Date.now(),
    })

    return result;
}

module.exports = uploadFile;

