export const getLocation = (job) => {
  const loc = job?.location || {};

  if (typeof loc === "string") return loc;

  return (
    [loc.village, loc.city, loc.district, loc.state]
      .filter(Boolean)
      .join(", ") ||
    loc.address ||
    "Location not specified"
  );
};

export const formatSalary = (job) => {
  if (job.salaryMin == null && job.salaryMax == null) {
    return "Salary not specified";
  }

  const format = (value) => Number(value).toLocaleString("en-IN");

  if (job.salaryMin != null && job.salaryMax != null) {
    return `₹${format(job.salaryMin)} - ₹${format(job.salaryMax)}`;
  }

  return `₹${format(job.salaryMin ?? job.salaryMax)}`;
};

// A job is "new" for 3 days after it was posted
export const isNewJob = (job, days = 3) =>
  Boolean(job?.createdAt) &&
  Date.now() - new Date(job.createdAt).getTime() < days * 24 * 60 * 60 * 1000;

export const timeAgo = (date) => {
  if (!date) return "";

  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hr ago`;
  if (seconds < 86400 * 30) return `${Math.floor(seconds / 86400)} days ago`;

  return new Date(date).toLocaleDateString("en-IN");
};
