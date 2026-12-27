import Button from '@app/components/Common/Button';
import SlideCheckbox from '@app/components/Common/SlideCheckbox';
import SlideOver from '@app/components/Common/SlideOver';
import useVisibilityFilters, {
  visibilityKeys,
} from '@app/hooks/useVisibilityFilters';
import defineMessages from '@app/utils/defineMessages';
import { FunnelIcon } from '@heroicons/react/24/solid';
import { useState } from 'react';
import { useIntl } from 'react-intl';

const messages = defineMessages('components.Discover.VisibilityFilters', {
  filters: 'Filters',
  visibility: 'Visibility',
  activefilters:
    '{count, plural, one {# Active Filter} other {# Active Filters}}',
  hideAvailable: 'Hide Available Media',
  hideRequested: 'Hide Requested Media',
  hideBlocklisted: 'Hide Blocklisted Items',
});

export const VisibilityToggles = () => {
  const intl = useIntl();
  const { filters, toggle } = useVisibilityFilters();

  return (
    <div>
      <div className="mb-2 text-lg font-semibold">
        {intl.formatMessage(messages.visibility)}
      </div>
      {visibilityKeys.map((key) => (
        <div key={key} className="flex items-center justify-between py-1">
          <span>{intl.formatMessage(messages[key])}</span>
          <SlideCheckbox checked={filters[key]} onClick={() => toggle(key)} />
        </div>
      ))}
    </div>
  );
};

const VisibilityButton = () => {
  const intl = useIntl();
  const { count } = useVisibilityFilters();
  const [show, setShow] = useState(false);

  return (
    <div className="mb-4 flex justify-end">
      <SlideOver
        show={show}
        title={intl.formatMessage(messages.filters)}
        subText={intl.formatMessage(messages.activefilters, { count })}
        onClose={() => setShow(false)}
      >
        <VisibilityToggles />
      </SlideOver>
      <Button onClick={() => setShow(true)} className="w-full sm:w-auto">
        <FunnelIcon />
        <span>{intl.formatMessage(messages.activefilters, { count })}</span>
      </Button>
    </div>
  );
};

export default VisibilityButton;
