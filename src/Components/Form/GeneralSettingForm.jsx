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

import { useCreateInfo, useGetInfo } from "../../store/api/generalSettingApi";

const IMAGE_URL = process.env.REACT_APP_IMAGE_URL;

function Form({ data, editId, onSuccessCreated }) {
  const createInfo = useCreateInfo(editId?._id);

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

  useEffect(() => {
    if (editId) {
      reset({
        websiteName: editId.websiteName || "",
        tagLine: editId.tagLine || "",
        phone: editId.phone || "",
        mobile: editId.mobile || "",
        email: editId.email || "",
        address: editId.address || "",
        facebook: editId.facebook || "",
        youtube: editId.youtube || "",
        whatsapps: editId.whatsapps || "",
        twitter: editId.twitterX || "", // Notice the mapping to your form field name
        instagram: editId.instagram || "",
        linkedIn: editId.linkedIn || "",
        googleNews: editId.googleNews || "",
        playStore: editId.playStore || "",
        appsStore: editId.appsStore || "",
        websiteTitle: editId.websiteTitle || "",
        discription: editId.metaDescription || "", // your form field name "discription" from metaDescription
        image: editId.logo ? `${IMAGE_URL}/${editId.logo}` : null,
      });
      setEdited(true);
    } else {
      reset({
        websiteName: "",
        tagLine: "",
        phone: "",
        mobile: "",
        email: "",
        address: "",
        facebook: "",
        youtube: "",
        whatsapps: "",
        twitter: "",
        instagram: "",
        linkedIn: "",
        googleNews: "",
        playStore: "",
        appsStore: "",
        websiteTitle: "",
        discription: "",
        image: null,
      });
      setEdited(false);
    }
  }, [editId, reset]);

  const [loading, setLoading] = useState(false);
  const [edited, setEdited] = useState(editId ? true : false);

  const mutation = useMutation({
    mutationFn: (data) => {
      return createInfo(data);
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

  const onSubmit = async (formData) => {
    setLoading(true);
    try {
      const data = new FormData();
      if (!formData.image) {
        toast.warning("Logo image is required!");
        setLoading(false);
        return;
      }
      data.append("websiteName", formData.websiteName); //
      data.append("tagLine", formData.tagLine); //
      data.append("phone", formData.phone); //
      data.append("mobile", formData.mobile); //
      data.append("email", formData.email); //
      data.append("address", formData.address); //
      data.append("facebook", formData.facebook); //
      data.append("youtube", formData.youtube); //
      data.append("whatsapps", formData.whatsapps); //
      data.append("twitterX", formData.twitter); //
      data.append("instagram", formData.instagram); //
      data.append("linkedIn", formData.linkedIn); //
      data.append("googleNews", formData.googleNews); //
      data.append("playStore", formData.playStore); //
      data.append("appsStore", formData.appsStore); //
      data.append("websiteTitle", formData.websiteTitle); //
      data.append("metaDescription", formData.discription); //
      data.append("image", formData.image); //

      mutation.mutate(data);
    } catch (error) {
      toast.error("Something went wrong.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} action="">
        <div className="row">
          <div className="col-sm-9">
            <div className="row">
              <div className="col-sm-12">
                <p className="brand-text border-bottom border-primary my-4">
                  Website Infomation
                </p>
              </div>
              {/* website name */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("websiteName")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`24 Bangladesh`}
                  label="Website Name"
                />
              </div>
              {/* Tag Line */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("tagLine")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`Most Popular News Protal`}
                  label="Tag Line"
                />
              </div>
              <div className="col-sm-12">
                <p className="brand-text border-bottom border-primary my-4">
                  Contact Info
                </p>
              </div>
              {/* Phone */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("phone")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`+880 123 456 789`}
                  label=" Phone Number"
                />
              </div>
              {/* mobile */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("mobile")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`+880 123 456 789`}
                  label="Mobile Number"
                />
              </div>
              {/* email */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("email")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`yourmail@yourdomain.com`}
                  label="Email"
                />
              </div>
              {/* Address */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("address")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`Address : ex: Dhaka, Bangladesh`}
                  label="Address"
                />
              </div>
              <div className="col-sm-12">
                <p className="brand-text border-bottom border-primary my-4">
                  Connect With
                </p>
              </div>
              {/* facebook */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("facebook")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`www.facebook.com`}
                  label="Facebook Page Link"
                />
              </div>
              {/* youtube link */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("youtube")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`www.youtube.com`}
                  label="Youtube Page Link"
                />
              </div>
              {/* Whats Apps Number */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("whatsapps")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`011234567890`}
                  label="What's App Number"
                />
              </div>
              {/*Twitter X  */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("twitter")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`www.twitter.com`}
                  label="Twitter Link"
                />
              </div>
              {/*Instragram  */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("instagram")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`www.instagram.com`}
                  label="Instagram Link"
                />
              </div>
              {/*LinkedIn  */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("linkedIn")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`www.linkedIn.com`}
                  label="LinkedIn Link"
                />
              </div>
              {/*Google News  */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("googleNews")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`www.news.google.com`}
                  label="Google News"
                />
              </div>
              <div className="col-sm-12">
                <p className="brand-text border-bottom border-primary my-4">
                  Dowload Link
                </p>
              </div>
              {/*play store  */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("playStore")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`www.play.google.com/`}
                  label="Play Store"
                />
              </div>
              {/*Apps Store  */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("appsStore")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`www.apple.com/app-store/`}
                  label="App Store"
                />
              </div>
              <div className="col-sm-12">
                <p className="brand-text border-bottom border-primary my-4">
                  SEO Information
                </p>
              </div>
              {/* website Title */}
              <div className="col-sm-4">
                <Input
                  icon="title"
                  {...register("websiteTitle")}
                  error={errors.name?.message}
                  type="text"
                  placeholder={`Website Title`}
                  label="Website Title"
                />
              </div>
              {/* meta Description */}
              <div className="col-sm-6">
                <Label className="mt-3" label={`Meta Discription `} />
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

              <BrandButton
                type="submit"
                // title={`${!loading ? "Login" : "Loading...."}`}
                title={`Save Change`}
                className="my-5"
              />
            </div>
          </div>
          <div className="col-sm-3">
            {/* image */}
            <div className="col-sm-4">
              {/* Image Upload */}
              <Controller
                name="image"
                control={control}
                defaultValue={null}
                render={({ field }) => (
                  <ImageUpload
                    label="Logo"
                    name="image"
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Form;
