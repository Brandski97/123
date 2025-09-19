"use client";

import { supabase } from "../../supabase/supabase";
import { Button } from "./ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "./ui/card";
import { User } from "@supabase/supabase-js";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PricingCard({ item, user }: {
    item: any,
    user: User | null
}) {
  const router = useRouter();

  // Handle checkout process
  const handleCheckout = async (priceId: string) => {

    if (!user) {
      // Redirect to login if user is not authenticated
      window.location.href = "/sign-in";
      return;
    }

    // For free plans or demo purposes, redirect directly to dashboard
    if (item?.prices?.[0]?.priceAmount === 0 || item.name.toLowerCase().includes('free')) {
      router.push('/dashboard');
      return;
    }

    try {
      const { data, error } = await supabase.functions.invoke('supabase-functions-create-checkout', {
        body: {
          productPriceId: priceId,
          successUrl: `${window.location.origin}/dashboard`,
          customerEmail: user.email || '',
          metadata: {
            user_id: user.id,
          } 
        },
        headers: {
          'X-Customer-Email': user.email || '',
        }
      });

      if (error) {
        throw error;
      }

      // Redirect to Stripe checkout
      if (data?.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (error) {
      console.error('Error creating checkout session:', error);
      // On error, still allow access to dashboard for demo purposes
      router.push('/dashboard');
    } 
  };

  // Handle direct dashboard access for demo/testing
  const handleSelectPlan = async () => {
    if (!user) {
      window.location.href = "/sign-in";
      return;
    }
    
    // Always redirect to dashboard for demo purposes
    router.push('/dashboard');
  };

    return (
        <Card className={`w-[350px] relative overflow-hidden ${item.popular ? 'border-2 border-emerald-500 shadow-xl scale-105' : 'border border-gray-200'}`}>
            {item.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-blue-50 opacity-30" />
            )}
            <CardHeader className="relative">
                {item.popular && (
                    <div className="px-4 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-emerald-600 to-blue-600 rounded-full w-fit mb-4">
                        Most Popular
                    </div>
                )}
                <CardTitle className="text-2xl font-bold tracking-tight text-gray-900">{item.name}</CardTitle>
                <CardDescription className="flex items-baseline gap-2 mt-2">
                    <span className="text-4xl font-bold text-gray-900">${item?.prices?.[0]?.priceAmount / 100}</span>
                    <span className="text-gray-600">/month</span>
                </CardDescription>
            </CardHeader>
            {item.description &&<CardContent className="relative">
                <ul className="space-y-4">
                    {item.description.split('\n').map((desc: string, index: number) => (
                        <li key={index} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-1" />
                            <span className="text-gray-600">{desc.trim()}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>}
            <CardFooter className="relative">
                <Button 
                    onClick={handleSelectPlan}
                    className={`w-full py-6 text-lg font-medium ${
                        item.popular 
                            ? 'bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white' 
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                    }`}
                >
                    Select Plan
                </Button>
            </CardFooter>
        </Card>
    )
}