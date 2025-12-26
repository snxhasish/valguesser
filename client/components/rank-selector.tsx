import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import ranks from "@/exports/ranks";
import Image from "next/image";

const RankSelector = ({
    selectedRank = { id: "iron", tier: 1 },
    setSelectedRank
}: {
    selectedRank?: { id: string, tier: number },
    setSelectedRank: ({ id, tier }: { id: string, tier: number }) => void
}) => {
    return (
        <RadioGroupPrimitive.Root
            className="max-w-md w-full grid grid-cols-3 gap-2"
            onValueChange={(v) => {
                const [id, tier] = v.split("-");
                setSelectedRank({ id, tier: Number(tier) });
            }}
        >
            {ranks.map((option) => (
                <RadioGroupPrimitive.Item
                    key={option.name}
                    value={`${option.id}-${option.tier}`}
                    className={cn(
                        "relative group ring-[1px] ring-border rounded p-1 text-start flex flex-col justify-center items-center gap-1",
                        "data-[state=checked]:ring-2 data-[state=checked]:ring-primary"
                    )}
                >
                    <CircleCheck className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 h-6 w-6 text-primary fill-primary stroke-primary-foreground group-data-[state=unchecked]:hidden" />

                    <Image
                        src={option.image}
                        alt={option.name}
                        height={40}
                        width={40}
                    />

                    <span className="text-xs text-muted-foreground font-medium">
                        {option.name}
                    </span>
                </RadioGroupPrimitive.Item>
            ))}
        </RadioGroupPrimitive.Root>
    );
};

export default RankSelector;