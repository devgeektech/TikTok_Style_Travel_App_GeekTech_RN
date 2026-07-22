import { isIos } from "./UtilsHelper"

//PROD
// export const enviornment = {
//   SERVER_URL: "https://server.beder.app/api/v1",
//   VIDEO_OPT_URL: "https://prd1rsq0lf.execute-api.eu-west-3.amazonaws.com/v1/process",
//   OUTPUT_VIDEO_BUCKET: "output-bucket-for-videos-prod",
//   AMPLITUDE_API: "a947a42c7a9f1c849dd61efc6623ae71",
//   FB_APP_ID: "4884351334927551",
//   ADJUST_API_KEY: "fzhx4cl9oxz4",
//   API_URL: "https://partners.api.skyscanner.net/apiservices/"
//   API_KEY: "be488420305913128293429015268372",
// }

//DEV
export const enviornment = {
  SERVER_URL: "https://beder-server.herokuapp.com/api/v1",
  VIDEO_OPT_URL: "https://bn2jk8mlmg.execute-api.eu-west-3.amazonaws.com/v1/process",
  OUTPUT_VIDEO_BUCKET: "output-bucket-for-videos",
  AMPLITUDE_API: "a947a42c7a9f1c849dd61efc6623ae71",
  FB_APP_ID: "4884351334927551",
  ADJUST_API_KEY: "fzhx4cl9oxz4",
  API_URL: "https://partners.api.skyscanner.net/apiservices/",
  API_KEY: "be488420305913128293429015268372",
}

// LOCALHOST
// export const enviornment = {
//   SERVER_URL: isIos() ? "http://localhost:3000/api/v1" : "http://10.0.2.2:3000/api/v1",
//   VIDEO_OPT_URL: "https://bn2jk8mlmg.execute-api.eu-west-3.amazonaws.com/v1/process",
//   OUTPUT_VIDEO_BUCKET: "output-bucket-for-videos",
//   AMPLITUDE_API: "a947a42c7a9f1c849dd61efc6623ae71",
//   FB_APP_ID: "4884351334927551",
//   ADJUST_API_KEY: "fzhx4cl9oxz4",
//   API_URL: "https://partners.api.skyscanner.net/apiservices/",
//   API_KEY: "be488420305913128293429015268372",
// }
