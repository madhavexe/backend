const {ImageKit} = require("@imagekit")

const imagekit = new ImageKit({
    privateKey: "private_EQ5VMEVxAYANGM7aVjy/hf98Jmg="
})

const uploadFile = async (buffer) => {

    const result = await imagekit.file.upload({
        file: buffer,
        fileName: "image.png"
    })

    return result;  

}

module.exports = uploadFile