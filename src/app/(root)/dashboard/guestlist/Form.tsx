// components/EventForm.tsx
"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { eventsActions, guestlistActions } from "@/server/features";

import InputField from "@/components/ui/InputField";
import CheckboxField from "@/components/ui/CheckboxField";
import SearchAutocomplete from "@/components/ui/SearchAutocomplete";
import { SubmittedBy, IGuestlist } from "@/server/features/guestlist/guestlist.interface";
import { IEvent } from "@/server/features/events/event.interface";
type GuestlistFormData = {
  fullName: string;
  email: string;
  phoneNumber: string;
  numberOfGuests: number;
  termsAccepted: boolean;
  submittedBy: SubmittedBy;
  startDate: string; // Assuming startDate is a string for input type="date"
  eventId?: string; // This will hold the actual event ID (string)
  event?: string; // This will hold the event name for display/search
  title?: string;
  imageUrl?: string;
};

const getInitialFormData = (guestlist?: IGuestlist): GuestlistFormData => ({
  fullName: guestlist?.fullName || "",
  email: guestlist?.email || "",
  phoneNumber: guestlist?.phoneNumber || "",
  numberOfGuests: guestlist?.numberOfGuests || 1,
  termsAccepted: guestlist?.termsAccepted || false,
  submittedBy: guestlist?.submittedBy || SubmittedBy.admin,
  startDate: guestlist?.startDate
    ? new Date(guestlist.startDate).toISOString().split('T')[0]
    : '', // Default to empty string if no startDate
  eventId: guestlist?.eventId || "", // Initialize eventId
  event: guestlist?.event?.name || "", // Initialize event name for display
  title: guestlist?.event?.name || "", // Initialize title from event name
  imageUrl: guestlist?.event?.mainImage || "", // Initialize imageUrl from event mainImage
});

interface GuestlistFormProps {
  guestlist?: IGuestlist;
  onClose: () => void;
  isDuplicate?: boolean;
}

export default function Form({
  guestlist,
  onClose,
  isDuplicate = false,
}: GuestlistFormProps) {
  const [formData, setFormData] = useState<GuestlistFormData>(() =>
    getInitialFormData(guestlist)
  );

  const [isSaving, setIsSaving] = useState(false);
  const queryClient = useQueryClient();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : name === "numberOfGuests"
          ? parseInt(value) || 0
          : value,
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);

    try {
      const payload: IGuestlist = {
        fullName: formData.fullName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        numberOfGuests: formData.numberOfGuests,
        termsAccepted: formData.termsAccepted,
        submittedBy: formData.submittedBy,
        // name: formData.title, // Pass title from formData
        startDate: formData.startDate ? new Date(formData.startDate) : undefined, // Convert string to Date object
        eventId: formData.eventId || undefined, 
      };

      if (isDuplicate || !guestlist) {
        await guestlistActions.createGuestlist(payload);
        toast.success("Guestlist entry created successfully");
      } else {
        await guestlistActions.updateGuestlist(guestlist?.id!, payload); // Assuming guestlist.id is available for update
        toast.success("Guestlist entry updated successfully");
      }

      queryClient.invalidateQueries({ queryKey: ["guestlist"] });
      onClose();
    } catch (error) {
      toast.error("Failed to save guestlist entry.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-20 m-2">
      <div className="w-full max-w-4xl p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 text-white overflow-auto max-h-[90vh]">
        <h2 className="text-2xl font-semibold mb-4">
          {isDuplicate ? "Duplicate Guestlist Entry" : guestlist ? "Edit Guestlist Entry" : "Create Guestlist Entry"}
        </h2>


{/* Event Search/Selection (for eventId and event name) */}
        <div className="mt-6 mb-6">
          <label className="block mb-2 font-bold text-yellow-50">Associated Event</label>
          <SearchAutocomplete
            onSelectItem={(item) => {
              setFormData((prev) => ({
                ...prev,
                eventId: item?.id || "",
                event: item?.name || "",
                title: item?.name || "", // Assuming title also comes from event name
                imageUrl: item?.mainImage || "", // Assuming imageUrl comes from event mainImage
              }));
            }}
            initialItem={
              guestlist?.eventId 
                ? { // Ensure the initial item matches the IEventData structure
                    id: guestlist.eventId,
                    name: guestlist.event?.name || "",
                    mainImage: guestlist.event?.mainImage || "",
                  }
                : undefined
            }
            searchAction={async (query) => {
              const events = await eventsActions.searchEventsAction(query); // Assuming you have this action
              return events
                .filter((e): e is IEvent & { id: string } => !!e.id)
                .map((e) => ({
                  id: e.id,
                  name: e.name || "",
                  mainImage: e.mainImage || "",
                }));
            }}
            placeholder="Search for an event..."
          />
        </div>



        {/* Full Name */}
        <InputField
          label="Full Name"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Enter full name"
        />

        {/* Email */}
        <InputField
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          type="email"
          placeholder="Enter email address"
        />

        {/* Phone Number */}
        <InputField
          label="Phone Number"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
          type="tel"
          placeholder="Enter phone number"
        />

        {/* Number of Guests */}
        <InputField
          label="Number of Guests"
          name="numberOfGuests"
          value={formData.numberOfGuests}
          onChange={handleChange}
          type="number"
          placeholder="1"
        />

        {/* Terms Accepted */}
        <CheckboxField
          label="Terms Accepted"
          name="termsAccepted"
          checked={formData.termsAccepted}
          onChange={handleChange}
        />

        {/* Submitted By */}
        <div className="mb-4">
          <label htmlFor="submittedBy" className="block text-sm font-medium mb-1">
            Submitted By
          </label>
          <select
            id="submittedBy"
            name="submittedBy"
            value={formData.submittedBy}
            onChange={(e) => handleChange(e as unknown as React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)}
            className="w-full p-3 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </div>

        {/* Start Date (Event Date) */}
        <InputField
          label="Event Date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          type="date"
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
