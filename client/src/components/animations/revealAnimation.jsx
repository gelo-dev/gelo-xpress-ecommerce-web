import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({ children, delay = 0 }) {
  const MotionDiv = motion.div;
  const reduceMotion = useReducedMotion();
  return (
    <MotionDiv
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : delay }}
      viewport={{ once: true }}
    >
      {children}
    </MotionDiv>
  );
}