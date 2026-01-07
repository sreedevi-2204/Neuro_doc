'use client';

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { motion } from "framer-motion"
import { Coffee, Utensils, Moon, Droplet } from "lucide-react"

type Props = {
  dietPlan: string
}

export default function ViewDietPlanDialog({ dietPlan }: Props) {
  const meals = React.useMemo(() => {
    if (!dietPlan) return []

    const parts = dietPlan
      .split(/(?=Breakfast:|Lunch:|Dinner:|Hydration:)/i)
      .map((p) => p.trim())
      .filter(Boolean)

    return parts.map((p) => {
      const [title, ...content] = p.split(":")
      return {
        title: title.trim(),
        content: content.join(":").trim(),
      }
    })
  }, [dietPlan])

  const getIcon = (title: string) => {
    if (/breakfast/i.test(title)) return <Coffee className="w-5 h-5 text-orange-500" />
    if (/lunch/i.test(title)) return <Utensils className="w-5 h-5 text-yellow-600" />
    if (/dinner/i.test(title)) return <Moon className="w-5 h-5 text-indigo-500" />
    if (/hydration/i.test(title)) return <Droplet className="w-5 h-5 text-blue-500" />
    return <Utensils className="w-5 h-5 text-green-500" />
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="default"
          size="sm"
          className="bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg shadow-md"
        >
             Diet Plan
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-3xl rounded-2xl bg-gradient-to-r from-green-50 to-white shadow-2xl p-8">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-green-700 flex items-center gap-2 justify-center">
             Personalized Diet Plan Report
          </DialogTitle>
        </DialogHeader>

        {meals.length > 0 ? (
          <motion.div
            className="mt-6 grid grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {meals.map((meal, index) => (
              <div
                key={index}
                className="p-5 bg-white border border-green-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <div className="flex items-center gap-2 mb-2">
                  {getIcon(meal.title)}
                  <h3 className="font-semibold text-green-800 text-lg">{meal.title}</h3>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                  {meal.content || "Not specified"}
                </p>
              </div>
            ))}
          </motion.div>
        ) : (
          <p className="mt-3 text-sm text-gray-500 italic text-center">
            No diet plan available.
          </p>
        )}

        <p className="text-xs text-gray-500 italic text-center mt-6">
          Stay consistent, eat mindfully, and hydrate well 💧
        </p>
      </DialogContent>
    </Dialog>
  )
}
