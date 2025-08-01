"use client";

import React, { useState, useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
// import { updateHeroSection, getEventByIdAction } from "@/utils/actions";
import { eventsActions, hSectionActions } from "@/server/features";
import InputField from "@/components/ui/InputField";
import CloudinaryUpload from "@/components/ui/CloudinaryUpload";
import SearchAutocomplete from "@/components/ui/SearchAutocomplete";
import { IEvent } from "@/server/features/events/event.interface";
import CheckboxField from "@/components/ui/CheckboxField";
// import { IHeroSection} from "@/server/features/hero/hero.interface";



interface FormProps {
  data?: any;
  onClose: () => void;
  isDuplicate?: boolean;
}

export default function HeroSectionStateForm({
  data: heroSectionState,
  onClose,
  isDuplicate = false,
}: FormProps) {
  const [formData, setFormData] = useState<any>({
    id: heroSectionState?.id || undefined,
    feature_image: heroSectionState?.feature_image || "",
    main_title: heroSectionState?.main_title || "",
    main_sub_title: heroSectionState?.main_sub_title || "",
    post_author_name: heroSectionState?.post_author_name || "",
    main_description: heroSectionState?.main_description || "",
    second_image: heroSectionState?.second_image || "",
    second_title: heroSectionState?.second_title || "",
    second_description: heroSectionState?.second_description || "",
    youtube_link: heroSectionState?.youtube_link || "",
    quote: heroSectionState?.quote || "",
    quote_author: heroSectionState?.quote_author || "",
    third_image: heroSectionState?.third_image || "",
    third_title: heroSectionState?.third_title || "",
    third_description: heroSectionState?.third_description || "",
    eventId: heroSectionState?.eventId || "",
    isActive: heroSectionState?.isActive ? heroSectionState?.isActive : false,
    createdAt: heroSectionState?.createdAt
      ? new Date(heroSectionState.createdAt)
      : undefined,
    updatedAt: heroSectionState?.updatedAt
      ? new Date(heroSectionState.updatedAt)
      : undefined,
  });

  const formDataRef = useRef(formData);

  useEffect(() => {
    formDataRef.current = formData;
  }, [formData]);

  const [initialEvent, setInitialEvent] = useState<{
  id?: string;
  name?: string;
  mainImage?: string;
  startDate?: Date | string;
}>();

  const [isLoadingInitialEvent, setIsLoadingInitialEvent] = useState(true);

  useEffect(() => {
    async function fetchInitialEvent() {
      if (heroSectionState?.eventId) {
        const eventDataFromServer = await eventsActions.getEventByIdAction(
          heroSectionState.eventId
        );

        if (eventDataFromServer) {
          setInitialEvent({
            id: eventDataFromServer?.id,
            name: eventDataFromServer?.name,
            mainImage: eventDataFromServer?.mainImage,
            startDate: eventDataFromServer.startDate,
          });
        }
      }
      setIsLoadingInitialEvent(false);
    }
    fetchInitialEvent();
  }, [heroSectionState?.eventId]);

  const queryClient = useQueryClient();
  const [isSaving, setIsSaving] = useState(false);

 const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, type, checked, value } = e.target;

  setFormData((prev: any) => ({
    ...prev,
    [name]: type === "checkbox" ? checked : value,
  }));
};


  const handleEventSelect = (event: any | null) => {
    setFormData((prev: any) => ({
      ...prev,
      eventId: event?.id || "",
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (!heroSectionState || isDuplicate) {
        // const data = heroSectionState
        const data = await hSectionActions.createHSection(formData);
        // console.log(data)
        toast.success("Hero Section created");
      } else {
        const data = await hSectionActions.updateHSection(formData.id, formData);
        // console.log(data);
        toast.success("Hero Section updated");
      }
      queryClient.invalidateQueries({ queryKey: ["hero-section"] });
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to save hero section.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-20">
      <div className="w-full max-w-3xl p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 text-white overflow-auto max-h-[90vh]">
        <h2 className="text-2xl font-semibold mb-4">Hero Section Form</h2>

        <div className="mb-4 mt-4">
          <CloudinaryUpload
            value={formData.feature_image}
            title="Feature Image"
            onChange={(url: string) =>
              setFormData((prev: any) => ({ ...prev, feature_image: url }))
            }
          />
          <InputField
            label="Title"
            name="main_title"
            value={formData.main_title}
            onChange={handleChange}
            placeholder="Enter title"
          />
          <CheckboxField
            label="Active"
            name="isActive"
            checked={formData.isActive}
            onChange={handleChange}
          />
          <InputField
            label="Sub title"
            name="main_sub_title"
            value={formData.main_sub_title}
            onChange={handleChange}
            placeholder="Enter sub title"
          />
          <InputField
            label="Description"
            name="main_description"
            value={formData.main_description}
            onChange={handleChange}
            placeholder="Enter description"
          />
          <InputField
            label="Post Author Name"
            name="post_author_name"
            value={formData.post_author_name}
            onChange={handleChange}
            placeholder="Enter author name"
          />
        </div>
        <div>
          <h2 className="mt-4">Second Section</h2>
          <CloudinaryUpload
            value={formData.second_image}
            title=""
            onChange={(url: string) =>
              setFormData((prev: any) => ({ ...prev, second_image: url }))
            }
          />
          <InputField
            label="Second Section Title"
            name="second_title"
            value={formData.second_title}
            onChange={handleChange}
            placeholder="Enter second section title"
          />
          <InputField
            label="Second Section Description"
            name="second_description"
            value={formData.second_description}
            onChange={handleChange}
            placeholder="Enter second section description"
          />
        </div>
        <div className="mt-4">
          <InputField
            label="Youtube Link"
            name="youtube_link"
            value={formData.youtube_link || ""}
            onChange={handleChange}
            placeholder="Enter youtube link"
          />
          <InputField
            label="Quote"
            name="quote"
            value={formData.quote}
            onChange={handleChange}
            placeholder="Enter quote"
          />
          <InputField
            label="Quote Author"
            name="quote_author"
            value={formData.quote_author}
            onChange={handleChange}
            placeholder="Enter quote author"
          />
        </div>
        <div>
          <h2 className="mt-4">Fourth Section</h2>
          <CloudinaryUpload
            value={formData.third_image}
            title=""
            onChange={(url: string) =>
              setFormData((prev: any) => ({ ...prev, third_image: url }))
            }
          />
          <InputField
            label="Fourth Section Title"
            name="third_title"
            value={formData.third_title}
            onChange={handleChange}
            placeholder="Enter fourth section title"
          />
          <InputField
            label="Fourth Section Description"
            name="third_description"
            value={formData.third_description}
            onChange={handleChange}
            placeholder="Enter fourth section description"
          />
        </div>

        {/* <div className="mt-6">
          <label className="block mb-2">Related Event</label>
          {isLoadingInitialEvent ? (
            <div className="p-2 bg-white/10 rounded-md text-center">
              Loading event...
            </div>
          ) : (
            <EventSearchAutocomplet
              onSelectEvent={handleEventSelect}
              initialEvent={initialEvent}
            />
          )}
        </div> */}



          {/* event Selection */}
                  <div className="mt-6">
                    <label className="block mb-2">Related Event</label>
                    {isLoadingInitialEvent ? (
                      <div className="p-2 bg-white/10 rounded-md text-center">
                        Loading events...
                      </div>
                    ) : (
                      <SearchAutocomplete
                        onSelectItem={(item) => handleEventSelect(item as IEvent | null)}
                        initialItem={
                          initialEvent && initialEvent.id
                            ? {
                                id: initialEvent.id,
                                name: initialEvent.name || '',
                                mainImage: initialEvent.mainImage,
                              }
                            : undefined
                        }
                        searchAction={async (query) => {
                          const cities = await eventsActions.searchEventsAction(query);
                          // Adapt data to fit SearchableItem, ensuring id is present.
                          return cities
                            .filter((c): c is IEvent & { id: string } => !!c.id)
                            .map((c) => ({
                              id: c.id,
                              name: c.name,
                              mainImage: c.mainImage,
                            }));
                        }}
                        placeholder="Search for a event..."
                      />
                    )}
                  </div>








        <div className="flex gap-4 mt-6 justify-end">
          <button
            onClick={onClose}
            type="button"
            className="px-4 py-2 bg-gray-500 hover:bg-gray-600 transition rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className={`px-4 py-2 rounded ${
              isSaving
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600"
            } text-white transition`}
          >
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
