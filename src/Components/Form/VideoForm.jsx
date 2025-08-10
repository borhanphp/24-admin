import { useState, useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useForm, Controller } from "react-hook-form";
import ReactQuill from "react-quill";
import Label from "../../ChildComponents/Label";
// child
import Input from "../../ChildComponents/Input";
import BrandButton from "../../ChildComponents/BrandButton";
import ImageUpload from "../../ChildComponents/ImageUpload";
import Select from "../../ChildComponents/Select";

// validationSchema
import { Rolechema } from "../validation/roleValidation";

// api
import { useGetTopic } from "../../store/api/topicApi";

import { useCreateVideo, useUpdateVideo } from "../../store/api/videoApi";
const IMAGE_URL = process.env.REACT_APP_IMAGE_URL;

function VideoForm({ data, editId, onSuccessCreated }) {
  const updateVideo = useUpdateVideo(editId?._id);
  // init
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
    watch,
  } = useForm({
    resolver: yupResolver(Rolechema),
  });

  const getTopic = useGetTopic();

  const {
    data: topicData,
    isLoading: isTopicLoading,
    error: topicError,
  } = useQuery({ queryKey: "topic", queryFn: getTopic });

  const transformedCategory = topicData?.categorys?.map((i) => ({
    label: i.name,
    value: i._id,
  }));

  useEffect(() => {
    if (editId) {
      reset({
        title: editId?.title || "",
        videoURL: editId?.videoURL || "",
        discription: editId?.discription || "",
        image: editId.image ? `${IMAGE_URL}/${editId.image}` : null,
        topic:
          editId?.topic?.map((t) => ({
            label: t?.name,
            value: t?._id,
          })) || [],
      });
      setEdited(true);
    }
  }, [editId, reset]);

  const createVideo = useCreateVideo();

  const [loading, setLoading] = useState(false);
  const [edited, setEdited] = useState(editId ? true : false);

  const mutation = useMutation({
    mutationFn: (data) => {
      return editId ? updateVideo(data) : createVideo(data);
    },
    onSuccess: (data) => {
      setLoading(false);
      toast.success("Creatred Successfuly");
      reset();
      onSuccessCreated(1);
    },
    onError: (error) => {
      toast.error(error.message);
      setLoading(false);
    },
  });

  const onSubmit = (formData) => {
    setLoading(true);

    try {
      const data = new FormData();

      if (!formData.image) {
        toast.warning("Image is required!");
        setLoading(false);
        return;
      }

      data.append("title", formData.title);
      data.append("videoURL", formData.videoURL);
      data.append("discription", formData.discription);
      data.append("image", formData.image);

      if (Array.isArray(formData.topic)) {
        formData.topic.forEach((item) => data.append("topic", item.value));
      }

      mutation.mutate(data);
    } catch (error) {
      setLoading(false);
      toast.error(error.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} action="">
        <div className="row">
          <div className="col-sm-9">
            <div className="row">
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("title")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`Title`}
                  label="Title"
                />
              </div>
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("videoURL")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`Youtube ID #WMHMLnuNIoY&pp=ygUDQkJD`}
                  label="Youtube Video ID"
                />
              </div>
              <div className="col-sm-4">
                <Controller
                  name="topic"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      isClearable
                      isMulti
                      options={transformedCategory}
                      placeholder="Select Topic"
                      label="Select Topic"
                    />
                  )}
                />
              </div>
              {/* details */}
              <div className="col-sm-6">
                <Label className="mt-3" label={`Discription `} />
                <Controller
                  name="discription"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <ReactQuill
                      {...field}
                      theme="snow"
                      className="bg-white"
                      onChange={(content) => field.onChange(content)}
                    />
                  )}
                />
              </div>
              {/* image */}
              <div className="col-sm-4">
                {/* Image Upload */}
                <Controller
                  name="image"
                  control={control}
                  defaultValue={null}
                  render={({ field }) => (
                    <ImageUpload
                      label="Featured Image"
                      name="image"
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>
              <BrandButton
                type="submit"
                // title={`${!loading ? "Login" : "Loading...."}`}
                title={`Save Change`}
                className="my-5"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default VideoForm;
