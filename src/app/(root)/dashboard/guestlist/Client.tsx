"use client";

import { useState, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { guestlistActions } from "@/server/features";
import Skeleton from "@/components/Skeleton";
import DeleteConfirmModal from "@/components/ui/DeleteConfirmModal";
import GuestlistManager from "./Manager";
import Image from "next/image";
import { IGuestlist } from "@/server/features/guestlist/guestlist.interface";
import Form from "./Form";
import { motion } from "framer-motion";

export default function EventClient() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["guestlist"],
    queryFn: guestlistActions.getGroupedGuestlistsByEvent,
  });
  const queryClient = useQueryClient();

  const [editingPost, setEditingPost] = useState<IGuestlist | null>(null);
  const [duplicatingPost, setDuplicatingPost] = useState<IGuestlist | null>(null);
  const [deletingPostId, setDeletingPostId] = useState<string>();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAndGroupedGuestlists = useMemo(() => {
    if (!data) return [];
    return data
      .map((group) => {
        const filteredGuests = group.guests.filter(
          (guest: IGuestlist) =>
            guest.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            guest.email?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        return {
          ...group,
          guests: filteredGuests,
          count: filteredGuests.length,
        };
      })
      .filter((group) => group.guests.length > 0)
      .sort((a, b) => {
        const dateA = a.event?.startDate ? new Date(a.event.startDate).getTime() : 0;
        const dateB = b.event?.startDate ? new Date(b.event.startDate).getTime() : 0;
        return dateB - dateA;
      });
  }, [data, searchTerm]);

  if (error) return <p className="text-red-500 text-center mt-20">Error fetching guestlist entries</p>;

  const handleDeleteConfirm = async () => {
    if (!deletingPostId) return;
    await guestlistActions.deleteGuestlist(deletingPostId);
    toast.success("Guestlist entry deleted!");
    queryClient.invalidateQueries({ queryKey: ["guestlist"] });
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 text-white bg-gray-400/20 rounded">
      <GuestlistManager onSearch={setSearchTerm} />

      <div className="mt-6 space-y-8">
        {filteredAndGroupedGuestlists.map((group) => (
          <motion.div
            key={group.eventId}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/5 rounded-xl shadow-lg p-4 border border-white/10"
          >
            <div className="flex items-center gap-4 mb-4">
              <Image
                src={group.event?.mainImage || "/fallback.png"}
                alt={group.event?.name || "Event Image"}
                width={100}
                height={100}
                className="rounded-lg object-cover hover:scale-105 transition-transform"
              />
              <div>
                <h2 className="text-2xl font-bold text-white">{group.event?.name || "Unnamed Event"}</h2>
                <p className="text-sm text-gray-300">
                  📅 {group.event?.startDate ? new Date(group.event.startDate).toLocaleDateString() : "N/A"}
                </p>
                <p className="text-sm text-gray-300">👥 Total Guests: {group.count}</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse">
                <thead>
                  <tr className="border-b border-white/20 text-left bg-white/10">
                    <th className="p-3">Full Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Guests</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                {!isLoading && <tbody>
                  {group.guests.map((guest:any) => (
                    <tr key={guest.id} className="border-b border-white/10 hover:bg-white/10 transition hidden sm:table-row">
                      <td className="p-3">{guest.fullName}</td>
                      <td className="p-3">{guest.email}</td>
                      <td className="p-3">{guest.numberOfGuests}</td>
                      <td className="p-3 text-right">
                        <div className="inline-flex gap-2 justify-end">
                          <button
                            onClick={() => setEditingPost(guest)}
                            className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
                          >
                            ✏️ Edit
                          </button>
                          <button
                            onClick={() => setDuplicatingPost(guest)}
                            className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
                          >
                            📄 Duplicate
                          </button>
                          <button
                            onClick={() => setDeletingPostId(guest.id)}
                            className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>}
              </table>
              {isLoading && <Skeleton />}
            </div>
            {/* Mobile Card View */}
           {!isLoading && <div className="sm:hidden space-y-4 mt-4">
              {group.guests.map((guest: any) => (
                <div key={guest.id} className="bg-white/10 p-4 rounded-lg shadow">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold">{guest.fullName}</h3>
                    <span className="text-sm text-gray-300">Guests: {guest.numberOfGuests}</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-4">{guest.email}</p>
                  
                    <div className="flex flex-row gap-2">
                    <button
                      onClick={() => setEditingPost(guest)} 
                      className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => setDuplicatingPost(guest)}
                      className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
                    >
                      📄 Duplicate
                    </button>
                    <button
                      onClick={() => setDeletingPostId(guest.id)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white text-sm rounded-md transition-all duration-200 shadow-sm flex items-center gap-1"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>}
          </motion.div>
        ))}
      </div>

      {editingPost && (
        <Form guestlist={editingPost} onClose={() => setEditingPost(null)} />
      )}
      {duplicatingPost && (
        <Form
          guestlist={{ ...duplicatingPost, id: "" }}
          onClose={() => setDuplicatingPost(null)}
          isDuplicate
        />
      )}
      {deletingPostId && (
        <DeleteConfirmModal
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeletingPostId(undefined)}
          message="Do you really want to delete this data? This action cannot be undone."
        />
      )}
    </div>
  );
}
