import Box from "../Box.tsx";
import Title from "../Title.tsx";
import type { AccountFooterProps } from "../../types/components/account_footer.ts";

const AccountFooter = ({ className }: AccountFooterProps) => {
  return (
    <footer className={`bg-canvas-muted p-7 md:h-40 ${className || ""}`}>
      <Box className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
        <div>
          <Title title="KindRed" className="text-sans font-bold" />
          <p className="text-eyebrow text-gray-600">
            A little of you. A lifeline for someone else.
          </p>
        </div>
        <div>
          <Title title="THE COMMUNITY" className="text-sans font-bold" />
          <p className="text-eyebrow text-gray-600">
            Donate blood ' Find a request
          </p>
          <p className="text-eyebrow text-gray-600">
            About KindRed ' How it works
          </p>
        </div>
        <div>
          <Title title="HERE TO HELP" className="text-sans font-bold" />
          <p className="text-eyebrow text-gray-600">
            Help center ' Safety & privacy
          </p>
          <p className="text-eyebrow text-gray-600">
            Terms of use ' Community guidelines
          </p>
        </div>
      </Box>
      <hr className="border-gray-300 mt-4" />
      <Box className="flex flex-col gap-2 mt-4 md:flex-row md:justify-between md:items-center">
        <div>
          <p className="text-small text-gray-600">
            KindRed connects people not, not blood supplies. Donation and
            compatibility decisions belong to licensed medical teams.
          </p>
        </div>
        <div>
          <p className="text-small text-gray-600">
            © 2026 KindRed. All rights reserved. Made for each other.
          </p>
        </div>
      </Box>
    </footer>
  );
};

export default AccountFooter;
