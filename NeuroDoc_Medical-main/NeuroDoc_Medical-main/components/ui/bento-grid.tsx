import { cn } from "@/lib/utils";
import React from "react";
import { motion } from "framer-motion";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-6 md:auto-rows-[18rem] md:grid-cols-3 p-4 md:p-6 bg-gradient-to-b from-blue-50 to-blue-100 rounded-2xl shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "group/bento relative flex flex-col justify-between rounded-2xl border border-blue-200 bg-white/80 backdrop-blur-md p-6 shadow-md hover:shadow-xl transition-all duration-300",
        "hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50",
        className
      )}
    >
      {header}
      <div className="transition-all duration-300 group-hover/bento:translate-x-1">
        <div className="flex items-center gap-3 mb-3">
          {icon && <div className="text-blue-600">{icon}</div>}
          <h3 className="font-semibold text-lg text-gray-800 group-hover/bento:text-blue-700">
            {title}
          </h3>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover/bento:border-blue-400/60 transition-all duration-300 pointer-events-none"></div>
    </motion.div>
  );
};
