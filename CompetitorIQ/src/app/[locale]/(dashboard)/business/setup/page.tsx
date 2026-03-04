"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BusinessTypeSelector } from "@/components/business/BusinessTypeSelector";
import { WebsiteClassifier } from "@/components/business/WebsiteClassifier";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AddressAutocomplete } from "@/components/maps/AddressAutocomplete";
import { RadiusSelector } from "@/components/maps/RadiusSelector";
import { getBusinessTypeByCode } from "@/lib/data/business-types";

type AddressState = {
  formattedAddress: string;
  lat: number;
  lng: number;
  placeId: string;
};

export default function BusinessSetupPage() {
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const locale = (params.locale as "de" | "en") ?? "de";

  const [step, setStep] = useState(1);
  const [businessName, setBusinessName] = useState("");
  const [selectedTypeCode, setSelectedTypeCode] = useState("");
  const [selectedLabelDe, setSelectedLabelDe] = useState("");
  const [selectedLabelEn, setSelectedLabelEn] = useState("");
  const [address, setAddress] = useState<AddressState | null>(null);
  const [radiusMinutes, setRadiusMinutes] = useState(15);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const googleApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  useEffect(() => {
    let mounted = true;

    void (async () => {
      try {
        const response = await fetch("/api/business", { method: "GET" });
        if (!response.ok) {
          return;
        }

        const data = (await response.json()) as {
          business?: {
            name: string;
            businessTypeCode: string;
            businessTypeLabelDe: string;
            businessTypeLabelEn: string;
            address: string;
            lat: number;
            lng: number;
            googlePlaceId?: string;
            searchRadiusMinutes: number;
          };
        };

        if (!mounted || !data.business) {
          return;
        }

        setBusinessName(data.business.name);
        setSelectedTypeCode(data.business.businessTypeCode);
        setSelectedLabelDe(data.business.businessTypeLabelDe);
        setSelectedLabelEn(data.business.businessTypeLabelEn);
        setRadiusMinutes(data.business.searchRadiusMinutes);
        setAddress({
          formattedAddress: data.business.address,
          lat: data.business.lat,
          lng: data.business.lng,
          placeId: data.business.googlePlaceId ?? "manual",
        });
      } catch {
        // noop
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const canProceedStep1 = selectedTypeCode.length > 0;
  const canProceedStep2 = businessName.trim().length > 1 && Boolean(address?.formattedAddress);

  const selectedType = useMemo(() => {
    return selectedTypeCode ? getBusinessTypeByCode(selectedTypeCode) : null;
  }, [selectedTypeCode]);

  async function saveBusiness() {
    if (!address || !selectedType) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const response = await fetch("/api/business", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: businessName,
          businessTypeCode: selectedType.code,
          businessTypeLabelDe: selectedType.label_de,
          businessTypeLabelEn: selectedType.label_en,
          websiteUrl: null,
          googlePlaceId: address.placeId,
          address: address.formattedAddress,
          lat: address.lat,
          lng: address.lng,
          searchRadiusMinutes: radiusMinutes,
        }),
      });

      const data = (await response.json()) as { error?: { message?: string } };
      if (!response.ok) {
        throw new Error(data.error?.message ?? "Could not save business");
      }

      router.push(`/${locale}/competitors`);
      router.refresh();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save business");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 p-2 lg:p-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Business Setup Wizard</CardTitle>
          <p className="text-sm text-muted-foreground">Step {step} of 3</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 1 ? (
            <section className="space-y-4">
              <Tabs defaultValue="manual">
                <TabsList>
                  <TabsTrigger value="website">{locale === "de" ? "Website analysieren" : "Analyze Website"}</TabsTrigger>
                  <TabsTrigger value="manual">{locale === "de" ? "Manuell auswaehlen" : "Manual selection"}</TabsTrigger>
                </TabsList>
                <TabsContent className="mt-4" value="website">
                  <WebsiteClassifier
                    locale={locale}
                    onAccept={(classification) => {
                      setSelectedTypeCode(classification.code);
                      setSelectedLabelDe(classification.labelDe);
                      setSelectedLabelEn(classification.labelEn);
                    }}
                  />
                </TabsContent>
                <TabsContent className="mt-4" value="manual">
                  <BusinessTypeSelector
                    locale={locale}
                    onSelect={(type) => {
                      setSelectedTypeCode(type.code);
                      setSelectedLabelDe(type.label_de);
                      setSelectedLabelEn(type.label_en);
                    }}
                    selectedTypeCode={selectedTypeCode}
                  />
                </TabsContent>
              </Tabs>
              {selectedTypeCode ? (
                <p className="text-sm text-muted-foreground">
                  Selected: {locale === "de" ? selectedLabelDe : selectedLabelEn} ({selectedTypeCode})
                </p>
              ) : null}
            </section>
          ) : null}

          {step === 2 ? (
            <section className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="business-name">Business name</Label>
                <Input
                  id="business-name"
                  onChange={(event) => setBusinessName(event.target.value)}
                  placeholder="My Local Business"
                  value={businessName}
                />
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <AddressAutocomplete apiKey={googleApiKey} onAddressSelected={setAddress} />
              </div>
              <div className="rounded-xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
                {address ? (
                  <>
                    <p>{address.formattedAddress}</p>
                    <p>
                      Lat/Lng: {address.lat.toFixed(6)}, {address.lng.toFixed(6)}
                    </p>
                  </>
                ) : (
                  <p>Select an address to continue.</p>
                )}
              </div>
            </section>
          ) : null}

          {step === 3 ? (
            <section className="space-y-4">
              <RadiusSelector minutes={radiusMinutes} onChange={setRadiusMinutes} />
            </section>
          ) : null}

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <div className="flex justify-between">
            <Button
              disabled={step === 1 || saving}
              onClick={() => setStep((current) => Math.max(1, current - 1))}
              type="button"
              variant="outline"
            >
              Back
            </Button>
            {step < 3 ? (
              <Button
                disabled={(step === 1 && !canProceedStep1) || (step === 2 && !canProceedStep2)}
                onClick={() => setStep((current) => Math.min(3, current + 1))}
                type="button"
              >
                Next
              </Button>
            ) : (
              <Button disabled={saving} onClick={() => void saveBusiness()} type="button">
                {saving ? "Saving..." : "Save & Find Competitors"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
