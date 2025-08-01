"use client";

import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import Image from "next/image";

import React from "react";

interface UserProperties {
  usr_city: string;
  usr_industry: string;
  usr_job_title: string;
  usr_middle_name: string;
  usr_postcode: string;
  usr_salutation: string;
  usr_state_region: string;
  usr_street_address: string;
  usr_street_address_2: string;
}
interface UserData {
  id: string;
  email: string;
  family_name: string;
  given_name: string;
  picture: string;
  username: string;
  phone_number: string;
  properties: UserProperties;
}

export const KindeUserAuthButtons = React.memo(() => {
  const { user, isAuthenticated, isLoading } = useKindeBrowserClient();

  if (isLoading) {
    return <div className="text-white text-center py-4">Loading user data...</div>;
  }

  if (!isAuthenticated || !user) {
    return <div className="text-white text-center py-4">Not authenticated.</div>;
  }

  return <UserDetails user={user as UserData} />; // Cast user to UserData as it's guaranteed by isAuthenticated
});

const UserDetails = ({ user }: { user: UserData }) => {
  const { given_name, email, picture, family_name } = user;

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-gray-700 rounded-lg shadow-md">
      <div className="flex flex-col items-center mb-4 w-full">
          {picture && (
            <Image 
              src={picture}
              alt={`${given_name} ${family_name}'s profile picture`}
              width={40}
              height={40}
              className="rounded-full mx-auto"
            />
          )}
          <div>
            <h2>
              <span className="font-semibold text-lg">{given_name} {family_name}</span>
            </h2>
            {/* <h2 className="text-sm text-gray-300">{email}</h2> */}
          </div>
      </div> 

      <LogoutLink className="w-full text-center py-2 px-4 bg-red-500 hover:bg-red-600 rounded-md transition-colors duration-200">Logout</LogoutLink>
    </div>
  );
};
