import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { propertyConfig } from './config/propertyConfig';
import { RoomId, addDaysDateString, getRoomById, getTodayDateString } from './data/rooms';
import { ActivePage, Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { Footer } from './components/Footer';
import { EnquiryDraft } from './components/BookingEnquiryBar';

const RoomDetailsView = lazy(() => import('./components/RoomDetailsView'));
const BookingEnquiryView = lazy(() => import('./components/BookingEnquiryView'));

function parseUrlState(): { page: ActivePage; roomId: RoomId } {
  const params = new URLSearchParams(window.location.search);
  const view = params.get('view');
  const roomParam = params.get('room');
  const validRoom: RoomId =
    roomParam === 'valley' || roomParam === 'pinewood' || roomParam === 'cottage'
      ? roomParam
      : 'cottage';

  if (view === 'room') {
    return { page: 'room', roomId: validRoom };
  }
  if (view === 'enquiry') {
    return { page: 'enquiry', roomId: validRoom };
  }
  return { page: 'home', roomId: validRoom };
}

function ViewFallback() {
  return (
    <div className="flex-1 min-h-[60vh] max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex items-center justify-center">
      <p className="font-label text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
        Loading view...
      </p>
    </div>
  );
}

export default function App() {
  const initial = parseUrlState();
  const [activePage, setActivePage] = useState<ActivePage>(initial.page);
  const [selectedRoomId, setSelectedRoomId] = useState<RoomId>(initial.roomId);

  const [enquiryDraft, setEnquiryDraft] = useState<EnquiryDraft>(() => {
    const today = getTodayDateString();
    return {
      checkIn: addDaysDateString(today, 7),
      checkOut: addDaysDateString(today, 10),
      adults: 2,
      children: 0,
      roomPreference: initial.page === 'enquiry' ? initial.roomId : 'cottage',
    };
  });

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseUrlState();
      setActivePage(parsed.page);
      setSelectedRoomId(parsed.roomId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (activePage === 'room') {
      const room = getRoomById(selectedRoomId);
      document.title = `${room?.name || 'Room Details'} — ${propertyConfig.propertyName}`;
    } else if (activePage === 'enquiry') {
      document.title = `Booking Enquiry — ${propertyConfig.propertyName}`;
    } else {
      document.title = `${propertyConfig.propertyName} — Boutique Mountain Homestay, Mussoorie`;
    }
  }, [activePage, selectedRoomId]);

  const syncUrl = useCallback((page: ActivePage, roomId?: RoomId) => {
    const url = new URL(window.location.href);
    if (page === 'home') {
      url.searchParams.delete('view');
      url.searchParams.delete('room');
    } else {
      url.searchParams.set('view', page);
      if (roomId) {
        url.searchParams.set('room', roomId);
      }
    }
    window.history.pushState({}, '', url.toString());
  }, []);

  const navigateHome = useCallback(
    (sectionId?: string) => {
      setActivePage('home');
      syncUrl('home');
      if (sectionId) {
        window.setTimeout(() => {
          if (sectionId === 'top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            const el = document.getElementById(sectionId);
            el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [syncUrl]
  );

  const openRoomDetails = useCallback(
    (roomId: RoomId) => {
      setSelectedRoomId(roomId);
      setActivePage('room');
      syncUrl('room', roomId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [syncUrl]
  );

  const openBookingEnquiry = useCallback(
    (roomId?: RoomId, overrideDraft?: EnquiryDraft) => {
      if (overrideDraft) {
        setEnquiryDraft(overrideDraft);
      } else if (roomId) {
        setSelectedRoomId(roomId);
        setEnquiryDraft((prev) => ({ ...prev, roomPreference: roomId }));
      }
      setActivePage('enquiry');
      syncUrl(
        'enquiry',
        roomId || (overrideDraft?.roomPreference !== 'any' ? overrideDraft?.roomPreference : undefined)
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [syncUrl]
  );

  const handleHeaderEnquiry = useCallback(() => {
    openBookingEnquiry(activePage === 'room' ? selectedRoomId : undefined);
  }, [activePage, openBookingEnquiry, selectedRoomId]);

  const handleFooterRoomDetails = useCallback(() => {
    openRoomDetails(selectedRoomId);
  }, [openRoomDetails, selectedRoomId]);

  const handleFooterEnquiry = useCallback(() => {
    openBookingEnquiry();
  }, [openBookingEnquiry]);

  const handleSelectRoomId = useCallback(
    (id: RoomId) => {
      setSelectedRoomId(id);
      syncUrl('room', id);
    },
    [syncUrl]
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-surface text-on-surface">
      {activePage === 'home' && (
        <div className="bg-primary text-on-primary border-b border-antique-gold/30 py-2 px-4 text-center">
          <p className="font-label text-[11px] sm:text-xs font-semibold uppercase tracking-widest">
            Your mountain escape awaits.
          </p>
        </div>
      )}

      <Header
        activePage={activePage}
        onNavigateHome={navigateHome}
        onNavigateEnquiry={handleHeaderEnquiry}
      />

      {activePage === 'home' && (
        <HomeView
          draft={enquiryDraft}
          onChangeDraft={setEnquiryDraft}
          onOpenRoomDetails={openRoomDetails}
          onOpenBookingEnquiry={openBookingEnquiry}
        />
      )}

      {activePage === 'room' && (
        <Suspense fallback={<ViewFallback />}>
          <RoomDetailsView
            selectedRoomId={selectedRoomId}
            onSelectRoomId={handleSelectRoomId}
            onEnquireForRoom={openBookingEnquiry}
          />
        </Suspense>
      )}

      {activePage === 'enquiry' && (
        <Suspense fallback={<ViewFallback />}>
          <BookingEnquiryView draft={enquiryDraft} onChangeDraft={setEnquiryDraft} />
        </Suspense>
      )}

      <Footer
        onNavigateHome={navigateHome}
        onOpenRoomDetails={handleFooterRoomDetails}
        onOpenBookingEnquiry={handleFooterEnquiry}
      />
    </div>
  );
}
