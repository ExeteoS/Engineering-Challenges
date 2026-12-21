/** @type {import('next').NextConfig} */
const nextConfig = {
  // Проектные инструкции управляются владельцем,
  // а не автоматически изменяются фреймворком.
  agentRules: false,

  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
