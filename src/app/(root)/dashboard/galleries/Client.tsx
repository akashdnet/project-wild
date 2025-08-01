"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { galleriesActions } from "@/server/features";
import Manager from "./Manager";
import Form from "./Form";
import Image from "next/image";
import Skeleton from "@/components/Skeleton";
import DeleteConfirmModal from "@/components/ui/DeleteConfirmModal";
import toast from "react-hot-toast";
import { IGallery } from "@/server/features/galleries/gallery.interface";

export default function VenueClient() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["gallery"],
    queryFn: galleriesActions.fetchGalleries,
  });

  const [editingPost, setEditingPost] = useState<IGallery | null>(null);
  const [duplicatingPost, setDuplicatingPost] = useState<IGallery | null>(null);
  const [deletingPostId, setDeletingPostId] = useState<string | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState("");
  const queryClient = useQueryClient();

  const filteredPosts = data?.filter((data: IGallery) =>
    data.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteConfirm = async () => {
    if (!deletingPostId) return;
    await galleriesActions.deleteGallery(deletingPostId);
    toast.success("Gallery deleted successfully!");
    queryClient.invalidateQueries({ queryKey: ["gallery"] });
    setDeletingPostId(undefined);
  };

  if (error)
    return (
      <p className="flex w-full m-auto justify-center items-center min-h-screen text-red-500 text-center">
        Error fetching Gallery
      </p>
    );

  return (
    <div className="flex flex-col min-h-screen p-4 sm:p-6">
      <Manager onSearch={setSearchTerm} />

      {/* Desktop Table */}
      <div className="hidden sm:block w-full p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 mt-6">
        <table className="w-full border-collapse text-white">
          <thead>
            <tr className="border-b border-white/30">
              <th className="p-3 text-left">Feature Image</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          {!isLoading && <tbody>
            {filteredPosts?.map((data: IGallery) => (
              <tr key={data.slug} className="border-b border-white/20 hover:bg-white/20 transition">
                <td className="p-3 w-24">
                  {data.featureImage ? (
                    <Image
                      src={data.featureImage.startsWith("http") ? data.featureImage : "/fallback.png"}
                      width={80}
                      height={80}
                      alt="gallery image"
                      loading="lazy"
                      className="object-cover rounded w-20 h-20"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-gray-300 rounded flex items-center justify-center text-gray-500 text-xs">
                      No Image
                    </div>
                  )}
                </td>
                <td className="p-3 max-w-[150px] overflow-hidden text-ellipsis">
                  <div className="break-words">{data.title}</div>
                </td>
                <td className="p-3 text-right">
                  <div className="inline-flex gap-2 justify-end">
                    <button
                      onClick={() => setEditingPost(data)}
                      className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => setDuplicatingPost(data)}
                      className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
                    >
                      📄 Duplicate
                    </button>
                    <button
                      onClick={() => setDeletingPostId(data.id)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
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

      {/* Mobile View */}
     {!isLoading && <div className="sm:hidden mt-4 space-y-4">
        {filteredPosts?.map((event: IGallery) => (
          <div key={event.slug} className="p-4 bg-white/10 rounded-lg text-white shadow border border-white/10">
            <div className="flex items-center gap-4 mb-3">
              <Image
                src={
                  event.featureImage && event.featureImage.startsWith("http")
                    ? event.featureImage
                    : "/fallback.png"
                }
                width={80}
                height={80}
                alt="gallery image"
                loading="lazy"
                className="object-cover rounded w-20 h-20 flex-shrink-0"
              />
              <div>
                <div className="font-bold text-lg">{event.title}</div>
                <div className="text-sm text-gray-300">
                  {event.createdAt ? new Date(event.createdAt).toLocaleDateString() : "N/A"}
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 justify-end">
              <button
                onClick={() => setEditingPost(event)}
                className="px-3 py-1 bg-neutral-900 hover:bg-neutral-700 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => setDuplicatingPost(event)}
                className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
              >
                📄 Duplicate
              </button>
              <button
                onClick={() => setDeletingPostId(event.id)}
                className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white text-sm rounded-md shadow-sm flex items-center gap-1"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>}

      {/* Modals */}
      {editingPost && (
        <Form data={editingPost} onClose={() => setEditingPost(null)} />
      )}
      {duplicatingPost && (
        <Form
          data={{ ...duplicatingPost }}
          onClose={() => setDuplicatingPost(null)}
          isDuplicate={true}
        />
      )}
      {deletingPostId && (
        <DeleteConfirmModal
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeletingPostId(undefined)}
          message="Do you really want to delete this event? This action cannot be undone."
        />
      )}
    </div>
  );
}
