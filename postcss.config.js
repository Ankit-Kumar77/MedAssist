
export default (ctx) => ({
  from: ctx.file,
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
});
