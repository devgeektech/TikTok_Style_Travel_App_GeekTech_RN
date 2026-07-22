import { Alert } from "react-native";
import reactotron from "reactotron-react-native";
import { trimVideo, getFilesFromPost, uniqueKey } from "@helpers/common";
import uuid from "react-native-uuid";

import { IPostData } from "@redux/posts/IPostTypes";
import aws, { Outposts, S3 } from "aws-sdk";
import { decode } from "base64-arraybuffer";
import fs from "react-native-fs";

export const s3 = new S3({
  accessKeyId: "",
  secretAccessKey: "",
});

interface IAWSParams {
  Bucket: string;
  Key: string;
  Body: any;
  ACL: string;
}

export const params: IAWSParams = {
  Bucket: "beder-app",
  Key: "",
  Body: "",
  ACL: "public-read",
};

export interface IFileType {
  duration: number;
  fileSize: number;
  uri: string;
  mime: string;
  key: string;
  data?: string;
  sourceURL?: string;
}
export interface MediaItem {
  duration?: number;
  fileSize?: number;
  uri?: string;
  mime?: string;
  key?: string;
  data?: string;
  name?: string;
}

export const uploadVideo = async (posts: Array<IPostData>, userId: number) => {
  try {
    if (!posts?.length) {
      return;
    }

    console.log("Start trimming ALL THE VIDEOS");

    //trimming
    const postTrimmed = await Promise.all(
      await posts?.map(async (post, i) => {
        console.log("Start trimming video on position ", i);
        if (post.trimmed) {
          // return await new Promise(() => {
          const fileUri = await trimVideo(
            post.file,
            { min: post.start * 1000, max: post.end * 1000 },
            post.mute,
          );
          console.log(`TRIMMED ${i}`, fileUri);

          return { ...post, file: { ...post.file, uri: fileUri } };
          // })
        } else {
          console.log(`NOT TRIMMED ${i}`, post.file.sourceURL);
          return { ...post };
        }
      }),
    );

    console.log("FINISH trimming ALL THE VIDEOS", postTrimmed);

    const files: Array<IFileType> = getFilesFromPost(postTrimmed);

    console.log("FILES AFTER trimming BEFORE UPLOAD", files);

    const uploadFiles = await files?.map(async (file, i) => {
      try {
        // if (file?.duration > 60) return
        console.log(`POSTTRIM: Start process video ${i}, ${file?.uri}`);

        const _fs = await fs.readFile(file?.uri, "base64");
        console.log(`POSTTRIM: FS ${i}`, _fs);

        params.Body = decode(_fs);

        console.log(`POSTTRIM: FILE DECODED ${i}`, params.Body);

        const extention = `${file?.mime}`.split("/")[1];
        if (extention?.toLocaleLowerCase() === "quicktime") {
          params.Key = `${userId}/albums/video_${uniqueKey()}_${new Date()}.mov`;
        } else {
          params.Key = `${userId}/albums/video_${uniqueKey()}_${new Date()}.${extention}`;
        }

        return await new Promise((res, rej) => {
          console.log(`POSTTRIM: Start upload video ${i}`, params);
          s3.upload(params, (err, data) => {
            if (err) {
              return rej(err);
            }

            console.log(`POSTTRIM: FINISH upload video ${i}`);
            return res(data);
          });
        });
      } catch (error) {
        alert(`Error uploading your video ${error}`);
        console.log("POSTTRIM ERROR ", error);
      }
    });
    return await Promise.all(uploadFiles);
  } catch (error) {
    alert(`Error uploading your post ${error}`);
    console.log("TRIMMING ERROR ", error);
  }
};
export const uploadProfileImage = async (file: MediaItem, userId: number) => {
  params.Body = decode(file?.data);
  const extention = `${file?.mime}`.split("/")[1];
  if (extention === "HEIC") {
    params.Key = `${userId}/${file.name}_${new Date()}.png`;
  } else {
    params.Key = `${userId}/${file.name}_${new Date()}.${extention}`;
  }
  return new Promise((res, rej) => {
    s3.upload(params, (err, data) => {
      if (err) {
        return rej(err);
      }

      return res(data);
    });
  });
};

export const uploadThumnail = async (file, userId: number) => {
  const _fs = await fs.readFile(file, "base64");
  params.Body = decode(_fs);
  params.Key = `${userId}/thumbnail/${uuid.v4()}.png`;

  return new Promise(async (res, rej) => {
    try {
      await s3.upload(params, (err, data) => {
        if (err) {
          console.log("error is here ", err);
          return rej(err);
        }

        console.log("returned data ", data);

        return res(data);
      });
    } catch (e) {
      console.log("error is here ", e);
    }
  });
};
