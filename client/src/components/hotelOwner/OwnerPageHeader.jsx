// Page title block used on the owner pages: small label, light/bold heading, one line of help, optional action
const OwnerPageHeader = ({ light, bold, description, action }) => (
  <div className="flex flex-wrap items-end justify-between gap-6">
    <div>
      <p className="text-[13px] tracking-[0.18em] uppercase text-stone-500">Owner</p>
      <h1 className="heading mt-2 text-4xl md:text-5xl">
        {light} <b>{bold}</b>
      </h1>
      {description && <p className="mt-2 text-[15px] text-stone-600">{description}</p>}
    </div>
    {action}
  </div>
);

export default OwnerPageHeader;
