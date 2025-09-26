const faceapi = require('face-api.js');
const canvas = require('canvas');
const { Canvas, Image, ImageData } = canvas;

// Monkey patch for face-api.js to work with node.js
faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

class FaceUtils {
  async loadModels() {
    await faceapi.nets.tinyFaceDetector.loadFromDisk('./ml-models/face_recognition');
    await faceapi.nets.faceLandmark68Net.loadFromDisk('./ml-models/face_recognition');
    await faceapi.nets.faceRecognitionNet.loadFromDisk('./ml-models/face_recognition');
  }
  
  async detectFaces(image) {
    const detections = await faceapi
      .detectAllFaces(image, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceDescriptors();
    
    return detections;
  }
  
  async compareFaces(descriptor1, descriptor2) {
    const distance = faceapi.euclideanDistance(descriptor1, descriptor2);
    return distance < 0.6; // Threshold for face matching
  }
}

module.exports = new FaceUtils();