// components/EventForm.tsx
"use client";

import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { citiesActions, eventsActions, venueActions } from "@/server/features";

// Using centralized, reusable UI components
import InputField from "@/components/ui/InputField";
import CurrencyInputField from "@/components/ui/CurrencyInputField";
import ArrayInputField from "@/components/ui/ArrayInputField";
import TextareaField from "@/components/ui/TextareaField";
import CheckboxField from "@/components/ui/CheckboxField";
import CloudinaryUpload from "@/components/ui/CloudinaryUpload";
import SearchAutocomplete from "@/components/ui/SearchAutocomplete";
// import SelectField from "@/components/ui/SelectField"; // Removed due to build error

import { IEvent } from "@/server/features/events/event.interface";
import { ICities } from "@/server/features/cities/cities.interface";
import { IVenue } from "@/types/allTypes";

type EventFormData = {
  name: string;
  slug: string;
  recommend: boolean;
  startDate: string;
  startTime: string;
  mainImage: string;
  imageZapierLink: string;
  cityId: string;
  venueId: string;
  bali: boolean;
  neighborhood: string;
  lineUp: string[];
  genres: string[];
  details: string;
  cost: string | number;
  minAge: string | number;
  promoterMail: string;
  websiteUrl: string;
  ticketLink: string;
  videoLink: string;
  recurring: string;
  currency: string;
  eventsMap: string;
  catchVenues: string[];
  socialFbLink: string;
  socialTwLink: string;
  socialWtLink: string;
  socialOtherLink: string;
  meta: string;
  venue: string;
  guestlist: boolean;
};

const getInitialFormData = (event?: IEvent): EventFormData => ({
  name: event?.name || "",
  slug: event?.slug || "",
  recommend: event?.recommend || false,
  startDate: event?.startDate
    ? new Date(event.startDate).toISOString().split("T")[0]
    : "",
  startTime: event?.startTime || "",
  mainImage: event?.mainImage || "",
  imageZapierLink: event?.imageZapierLink || "",
  cityId: event?.cityId || "",
  venueId: event?.venueId || "",
  bali: event?.bali || false,
  neighborhood: event?.neighborhood || "",
  lineUp: event?.lineUp || [],
  genres: event?.genres || [],
  details: event?.details || "",
  cost: event?.cost ?? "",
  minAge: event?.minAge ?? "",
  promoterMail: event?.promoterMail || "",
  websiteUrl: event?.websiteUrl || "",
  ticketLink: event?.ticketLink || "",
  videoLink: event?.videoLink || "",
  recurring: event?.recurring || "",
  currency: event?.currency || "USD",
  eventsMap: event?.eventsMap || "",
  catchVenues: event?.catchVenues || [],
  socialFbLink: event?.socialFbLink || "",
  socialTwLink: event?.socialTwLink || "",
  socialWtLink: event?.socialWtLink || "",
  socialOtherLink: event?.socialOtherLink || "",
  meta: event?.meta || "",
  venue: event?.venue || "",
  guestlist: event?.guestlist || false,
});

interface EventFormProps {
  event?: IEvent;
  onClose: () => void;
  isDuplicate?: boolean;
}

export default function EventForm({
  event,
  onClose,
  isDuplicate = false,
}: EventFormProps) {
  const [formData, setFormData] = useState<EventFormData>(() =>
    getInitialFormData(event)
  );

  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingInitialData, setIsLoadingInitialData] = useState(true);
  const queryClient = useQueryClient();

  const [initialCity, setInitialCity] = useState<ICities | undefined>(
    undefined
  );
  const [initialVenue, setInitialVenue] = useState<IVenue | undefined>(
    undefined
  );

  useEffect(() => {
    const fetchInitialData = async () => {
      if (!event?.cityId && !event?.venueId) {
        setIsLoadingInitialData(false);
        return;
      }

      setIsLoadingInitialData(true);

      const cityPromise = event.cityId
        ? citiesActions.getCitiesByIdAction(event.cityId)
        : Promise.resolve(null);

      const venuePromise = event.venueId
        ? venueActions.getVenueByIdAction(event.venueId)
        : Promise.resolve(null);

      try {
        const [cityData, venueData] = await Promise.all([
          cityPromise,
          venuePromise,
        ]);
        if (cityData) setInitialCity(cityData);
        if (venueData) setInitialVenue(venueData);
      } catch (error) {
        console.error("Failed to fetch initial data", error);
        toast.error("Could not load initial city or venue data.");
      } finally {
        setIsLoadingInitialData(false);
      }
    };

    fetchInitialData();
  }, [event?.cityId, event?.venueId]);

  const handleCitySelect = (city: ICities | null) => {
    setFormData((prev) => ({
      ...prev,
      cityId: city?.id || "",
    }));
  };

  const handleVenueSelect = (venue: IVenue | null) => {
    setFormData((prev) => ({
      ...prev,
      venueId: venue?.id || "",
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleArrayChange = (field: string) => (updatedArray: string[]) => {
    setFormData((prev) => ({
      ...prev,
      [field]: updatedArray,
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const payload = {
        ...formData,
        cost: Number(String(formData.cost).replace(/,/g, "")) || 0,
        minAge: formData.minAge ? Number(formData.minAge) : undefined,
      };

      if (isDuplicate || !event) {
        await eventsActions.createEvent(payload);
        toast.success("Event created successfully");
      } else {
        await eventsActions.updateEvent(event.id!, payload);
        toast.success("Event updated successfully");
      }

      queryClient.invalidateQueries({ queryKey: ["events"] });
      onClose();
    } catch (error) {
      toast.error("Failed to save event.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-20 m-2">
      <div className="w-full max-w-4xl p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 text-white overflow-auto max-h-[90vh]">
        <h2 className="text-2xl font-semibold mb-4">
          {isDuplicate
            ? "Duplicate Event"
            : event
            ? "Edit Event"
            : "Create Event"}
        </h2>

        {/* Name */}
        <InputField
          label="Title"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Event Title"
        />

        {/* Recommend */}
        <CheckboxField
          label="Recommend"
          name="recommend"
          checked={formData.recommend}
          onChange={handleChange}
        />

        {/* Start Date */}
        <InputField
          label="Start Date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          type="date"
        />

        {/* Start Time */}
        <InputField
          label="Start Time"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          type="time"
        />

        {/* Main Image Upload */}
        <div className="mb-4">
          <CloudinaryUpload
            value={formData.mainImage}
            onChange={(url) =>
              setFormData((prev) => ({ ...prev, mainImage: url }))
            }
          />
        </div>

        {/* Image Zapier Link */}
        <InputField
          label="Zapier Image Link"
          name="imageZapierLink"
          value={formData.imageZapierLink}
          onChange={handleChange}
          type="url"
          placeholder="https://zapier.com/... "
        />

        {/* City Selection */}
        <div className="mt-6">
          <label className="block mb-2">City</label>
          {isLoadingInitialData ? (
            <div className="p-2 bg-white/10 rounded-md text-center">
              Loading cities...
            </div>
          ) : (
            <SearchAutocomplete
              onSelectItem={(item) => handleCitySelect(item as ICities | null)}
              initialItem={
                initialCity && initialCity.id
                  ? {
                      id: initialCity.id,
                      name: initialCity.title,
                      mainImage: initialCity.mainImage,
                    }
                  : undefined
              }
              searchAction={async (query) => {
                const cities = await citiesActions.searchCitiesAction(query);
                // Adapt data to fit SearchableItem, ensuring id is present.
                return cities
                  .filter((c): c is ICities & { id: string } => !!c.id)
                  .map((c) => ({
                    id: c.id,
                    name: c.title,
                    mainImage: c.mainImage,
                  }));
              }}
              placeholder="Search for a city..."
            />
          )}
        </div>

        {/* Venue Selection */}
        <div className="mt-6 mb-6">
          <label className="block mb-2">Venue</label>
          {isLoadingInitialData ? (
            <div className="p-2 bg-white/10 rounded-md text-center">
              Loading venue...
            </div>
          ) : (
            <SearchAutocomplete
              onSelectItem={(item) => handleVenueSelect(item as IVenue | null)}
              initialItem={ 
                initialVenue && initialVenue.id
                  ? {
                      id: initialVenue.id,
                      name: initialVenue.name || "",
                      mainImage: initialVenue.mainImage,
                    }
                  : undefined
              }
              searchAction={async (query) => {
                const venue = await venueActions.searchVenueAction(query);
                // Adapt data to fit SearchableItem, ensuring id is present.
                return venue
                  .filter((c) => !!c.id && !!c.name)
                  .map((c) => ({
                    id: c.id!,
                    name: c.name!,
                    mainImage: c.mainImage,
                  }));
              }}
              placeholder="Search for a venue..."
            />
          )}
        </div>

        {/* Neighborhood */}
        <InputField
          label="Neighborhood"
          name="neighborhood"
          value={formData.neighborhood}
          onChange={handleChange}
        />

        {/* Line Up */}
        <ArrayInputField
          label="Line Up"
          value={formData.lineUp}
          onChange={handleArrayChange("lineUp")}
        />

        {/* Genres */}
        <ArrayInputField
          label="Genres"
          value={formData.genres}
          onChange={handleArrayChange("genres")}
        />

        {/* Catch Venues */}
        <ArrayInputField
          label="Catch Venues"
          value={formData.catchVenues}
          onChange={handleArrayChange("catchVenues")}
        />

        {/* Details */}
        <TextareaField
          label="Details"
          name="details"
          value={formData.details}
          onChange={handleChange}
          placeholder="Write about event..."
        />

        {/* Minimum Age */}
        <InputField
          label="Minimum Age"
          name="minAge"
          value={formData.minAge}
          onChange={handleChange}
          type="number"
          placeholder="18"
        />

        {/* Recurring */}
        {/* <SelectField
          label="Recurring"
          name="recurring"
          value={formData.recurring}
          onChange={handleChange}
          options={["", "Daily", "Weekly", "Monthly", "Yearly"]}
          placeholder="Select recurring option"
        /> */}

        {/* Cost */}
        <CurrencyInputField
          label="Cost"
          name="cost"
          value={formData.cost}
          currency={formData.currency}
          onChange={({ value, currency }) =>
            setFormData((prev) => ({ ...prev, cost: value, currency }))
          }
        />

        {/* Promoter Mail */}
        <InputField
          label="Promoter Mail"
          name="promoterMail"
          value={formData.promoterMail}
          onChange={handleChange}
          type="email"
          placeholder="promoter@example.com"
        />

        {/* Video Link */}
        <InputField
          label="Video Link"
          name="videoLink"
          value={formData.videoLink}
          onChange={handleChange}
          type="url"
          placeholder="https://youtube.com/..."
        />

        {/* Events Map */}
        <InputField
          label="Events Map Link"
          name="eventsMap"
          value={formData.eventsMap}
          onChange={handleChange}
          type="url"
          placeholder="https://maps.google.com/..."
        />

        {/* Social Links */}
        <InputField
          label="Facebook Link"
          name="socialFbLink"
          value={formData.socialFbLink}
          onChange={handleChange}
          type="url"
        />
        <InputField
          label="Twitter Link"
          name="socialTwLink"
          value={formData.socialTwLink}
          onChange={handleChange}
          type="url"
        />

        {/* Add more social links as needed */}

        {/* Website URL */}
        <InputField
          label="Website URL"
          name="websiteUrl"
          value={formData.websiteUrl}
          onChange={handleChange}
          type="url"
        />

        {/* Ticket Link */}
        <InputField
          label="Ticket Link"
          name="ticketLink"
          value={formData.ticketLink}
          onChange={handleChange}
          type="url"
        />

        {/* Meta Description */}
        <TextareaField
          label="Meta Description"
          name="meta"
          value={formData.meta}
          onChange={handleChange}
          placeholder="SEO friendly description"
        />

        {/* Guestlist Checkbox */}
        <CheckboxField
          label="Guestlist Available"
          name="guestlist"
          checked={formData.guestlist}
          onChange={handleChange}
        />

        {/* Save Button */}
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
