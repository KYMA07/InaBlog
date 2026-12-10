"use client";

import { useFetchNames } from "@/features/posts/hooks/useFetchNames";
import { useFetchAvatar } from "@/features/posts/hooks/useFetchAvatar";
import { ImageCard } from "./image-card";
import { ImageListSkeleton } from "./image-list-skeleton";

export function ImageList() {
  const {
    data: userData,
    isLoading: userLoading,
    isError: userError,
  } = useFetchNames();

  const {
    data: picData,
    isLoading: picLoading,
    isError: picError,
  } = useFetchAvatar();

  if (userLoading || picLoading) return <ImageListSkeleton />;

  if (userError) return <p>Error loading user.</p>;
  if (picError) return <p>Error loading image.</p>;

  if (!userData || !picData) return null;

  const usersMap = new Map(
    userData.users.slice(10, 20).map((user, i) => [i + 1, user]),
  );
  const picMap = new Map(
    picData.slice(10, 20).map((image, i) => [i + 1, image]),
  );

  return (
    <div className="space-y-4">
      {userData.users.slice(0, 5).map((user) => (
        <ImageCard
          key={user.id}
          name={
            usersMap.get(user.id) ?? {
              id: 0,
              firstName: "",
              lastName: "",
              maidenName: "",
              age: 0,
              gender: "",
              email: "",
              phone: "",
              username: "",
              password: "",
              birthDate: "",
              image: "",
              bloodGroup: "",
              height: 0,
              weight: 0,
              eyeColor: "",
              hair: {
                color: "",
                type: "",
              },
              ip: "",
              address: {
                address: "",
                city: "",
                state: "",
                stateCode: "",
                postalCode: "",
                coordinates: {
                  lat: 0,
                  lng: 0,
                },
                country: "",
              },
              macAddress: "",
              university: "",
              bank: {
                cardExpire: "",
                cardNumber: "",
                cardType: "",
                currency: "",
                iban: "",
              },
              company: {
                department: "",
                name: "",
                title: "",
                address: {
                  address: "",
                  city: "",
                  state: "",
                  stateCode: "",
                  postalCode: "",
                  coordinates: {
                    lat: 0,
                    lng: 0,
                  },
                  country: "",
                },
              },
              ein: "",
              ssn: "",
              userAgent: "",
              crypto: {
                coin: "",
                wallet: "",
                network: "",
              },
              role: "",
            }
          }
          image={
            picMap.get(user.id) ?? {
              albumId: 0,
              id: 0,
              title: "Default avatar",
              url: "https://imgs.search.brave.com/4lZ7Gt3q5bs_DrxYuiyR4M14f1oT43bD-R-WMiWRgOk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2E1L2Nm/L2Q3L2E1Y2ZkN2Rl/ZDAwNmYwOGNlMzFk/Y2FkZWFjOGQ4Yjgx/LmpwZw",
              thumbnailUrl:
                "https://imgs.search.brave.com/4lZ7Gt3q5bs_DrxYuiyR4M14f1oT43bD-R-WMiWRgOk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2E1L2Nm/L2Q3L2E1Y2ZkN2Rl/ZDAwNmYwOGNlMzFk/Y2FkZWFjOGQ4Yjgx/LmpwZw",
            }
          }
        />
      ))}
    </div>
  );
}
