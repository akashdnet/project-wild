'use client';

import React from 'react';
import { LoginLink, RegisterLink } from "@kinde-oss/kinde-auth-nextjs";
import Image from 'next/image';

export default function AuthPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(to bottom right, #1a202c, #000000)', // from-gray-900 to-black
      color: 'white', 
      fontFamily: 'Inter, sans-serif', // Added a modern font family
      padding: '1rem' // p-4
    }}>
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(12px)',
        borderRadius: '1rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        padding: '2rem 3rem', // p-8 md:p-12
        width: '100%',
        maxWidth: '28rem', // max-w-md
        border: '1px solid rgba(255, 255, 255, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <div style={{
          marginBottom: '2rem',
          textAlign: 'center'
        }}> 
          <Image
            src="/wild-and-free-logo.png" // Make sure you have a logo at this path
            alt="Wild and Free Logo"
            width={120}
            height={120}
            style={{
              marginLeft: 'auto',
              marginRight: 'auto',
              marginBottom: '1rem'
            }}
          />
          <h1 style={{
            fontSize: '2.25rem',
            fontWeight: '700',
            color: 'white',
            marginBottom: '0.5rem'
          }}>Welcome</h1>
          <p style={{
            color: 'rgb(209, 213, 219)'
          }}>Sign in or create an account to manage your events.</p> 
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem', // space-y-4
          width: '100%'
        }}>
          <LoginLink
            postLoginRedirectURL="/dashboard/events"
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '0.75rem 1.5rem',
              backgroundColor: 'rgb(37, 99, 235)',
              borderRadius: '0.5rem',
              color: 'white',
              fontWeight: '600',
              fontSize: '1.125rem',
              transitionProperty: 'background-color',
              transitionDuration: '300ms', 
              boxSizing: 'border-box', // Ensure padding and border are included in the element's total width and height
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' // shadow-md
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(29 78 216)'} // hover:bg-blue-700
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(37 99 235)'}
          >
            Sign In
          </LoginLink>

          <RegisterLink
            postLoginRedirectURL="/dashboard/events"
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '0.75rem 1.5rem',
              backgroundColor: 'rgb(22, 163, 74)',
              borderRadius: '0.5rem',
              color: 'white',
              fontWeight: '600',
              fontSize: '1.125rem',
              transitionProperty: 'background-color',
              transitionDuration: '300ms', 
              boxSizing: 'border-box', // Ensure padding and border are included in the element's total width and height
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' // shadow-md
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(21 128 61)'} // hover:bg-green-700
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(22 163 74)'}
          >
            Sign Up
          </RegisterLink>
        </div>

        <div style={{
          marginTop: '2rem',
          fontSize: '0.875rem',
          color: 'rgb(156, 163, 175)',
          textAlign: 'center'
        }}>
          <p>Powered by Kinde Auth</p> 
        </div>
 </div>
    </div>
  );
}
