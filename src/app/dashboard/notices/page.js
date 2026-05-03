// src/app/dashboard/notices/page.js
'use client';

import { useState, useEffect } from 'react';
import {
  Newspaper,
  AlertTriangle,
  Calendar,
  MapPin,
  Users,
  Syringe,
  Shield,
  Heart,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

export default function NoticesPage() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call with dummy data
    setTimeout(() => {
      setNotices(dummyNotices);
      setLoading(false);
    }, 500);
  }, []);

  const dummyNotices = [
    {
      id: 1,
      type: 'outbreak',
      title: 'Seasonal Influenza Update',
      summary: 'Increased influenza activity reported in Northern regions. Vaccination recommended for high-risk groups.',
      date: '2024-01-15',
      location: 'Northern Region',
      severity: 'high',
      category: 'Outbreak Alert',
      details: [
        'H3N2 strain predominant this season',
        'Vaccine effectiveness estimated at 65%',
        'Antiviral medications available',
        'High-risk groups: elderly, children, immunocompromised'
      ],
      actions: [
        'Get vaccinated if not already',
        'Practice hand hygiene',
        'Stay home if symptomatic',
        'Seek medical care for severe symptoms'
      ]
    },
    {
      id: 2,
      type: 'advisory',
      title: 'COVID-19 Variant Monitoring',
      summary: 'New variant under monitoring. Current vaccines remain effective against severe disease.',
      date: '2024-01-10',
      location: 'Global',
      severity: 'medium',
      category: 'Health Advisory',
      details: [
        'Variant designated as variant of interest',
        'No evidence of increased severity',
        'Testing protocols updated',
        'Boosters recommended for vulnerable populations'
      ],
      actions: [
        'Stay updated on booster recommendations',
        'Continue testing if symptomatic',
        'Follow local guidelines'
      ]
    },
    {
      id: 3,
      type: 'recall',
      title: 'Blood Pressure Monitor Recall',
      summary: 'Brand X blood pressure monitors manufactured between Jan-Mar 2023 may give inaccurate readings.',
      date: '2024-01-08',
      location: 'National',
      severity: 'medium',
      category: 'Medical Device Recall',
      details: [
        'Models affected: BP-1000, BP-2000',
        'Error margin of ±15 mmHg possible',
        'Recall issued by manufacturer',
        'Free replacement available'
      ],
      actions: [
        'Discontinue use immediately',
        'Contact manufacturer for replacement',
        'Schedule alternative BP monitoring'
      ]
    },
    {
      id: 4,
      type: 'guideline',
      title: 'Updated Hypertension Guidelines',
      summary: 'New treatment targets for hypertension management released by national cardiology society.',
      date: '2024-01-05',
      location: 'National',
      severity: 'low',
      category: 'Clinical Guidelines',
      details: [
        'Target BP reduced to <130/80 mmHg',
        'First-line treatment recommendations updated',
        'Lifestyle modifications emphasized',
        'Annual screening for at-risk populations'
      ],
      actions: [
        'Review current patient treatments',
        'Update clinical protocols',
        'Patient education materials available'
      ]
    },
    {
      id: 5,
      type: 'alert',
      title: 'Measles Outbreak in Metro Area',
      summary: 'Confirmed measles cases in downtown area. Unvaccinated individuals at risk.',
      date: '2024-01-03',
      location: 'Metropolitan Area',
      severity: 'high',
      category: 'Disease Outbreak',
      details: [
        '12 confirmed cases reported',
        'Exposure sites identified',
        'MMR vaccine effectiveness high',
        'Contact tracing underway'
      ],
      actions: [
        'Verify vaccination status',
        'Report suspected cases immediately',
        'Isolate suspected patients',
        'Enhanced surveillance activated'
      ]
    },
    {
      id: 6,
      type: 'info',
      title: 'New Telehealth Guidelines',
      summary: 'Updated reimbursement policies for telehealth services effective February 2024.',
      date: '2024-01-01',
      location: 'National',
      severity: 'low',
      category: 'Policy Update',
      details: [
        'Expanded coverage for remote patient monitoring',
        'Audio-only visits now reimbursed',
        'Documentation requirements updated',
        'Cross-state licensing provisions extended'
      ],
      actions: [
        'Update billing procedures',
        'Train staff on new requirements',
        'Review documentation templates'
      ]
    }
  ];

  const getTypeIcon = (type) => {
    switch(type) {
      case 'outbreak':
        return <AlertTriangle size={20} className="text-[#DA1E28]" />;
      case 'advisory':
        return <Shield size={20} className="text-[#FF6B00]" />;
      case 'recall':
        return <AlertCircle size={20} className="text-[#DA1E28]" />;
      case 'guideline':
        return <Syringe size={20} className="text-[#24A148]" />;
      case 'alert':
        return <AlertTriangle size={20} className="text-[#DA1E28]" />;
      default:
        return <Heart size={20} className="text-[#0F62FE]" />;
    }
  };

  const getSeverityBadge = (severity) => {
    switch(severity) {
      case 'high':
        return <span className="px-2 py-1 text-xs font-medium bg-[#FFF0F0] text-[#DA1E28] rounded">High Severity</span>;
      case 'medium':
        return <span className="px-2 py-1 text-xs font-medium bg-[#FFF3E8] text-[#FF6B00] rounded">Medium Severity</span>;
      default:
        return <span className="px-2 py-1 text-xs font-medium bg-[#E8F5E8] text-[#24A148] rounded">Low Severity</span>;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#161616] mb-1">Health Notices</h1>
          <p className="text-sm text-[#6F6F6F]">Disease outbreaks, health advisories, and clinical updates</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-xs text-[#6F6F6F]">
            <CheckCircle size={14} className="text-[#24A148]" />
            <span>Last updated: Today</span>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Active Alerts</p>
              <p className="text-2xl font-semibold text-[#161616] mt-1">
                {notices.filter(n => n.severity === 'high').length}
              </p>
            </div>
            <AlertTriangle size={32} className="text-[#DA1E28] opacity-50" />
          </div>
        </div>
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Total Notices</p>
              <p className="text-2xl font-semibold text-[#161616] mt-1">{notices.length}</p>
            </div>
            <Newspaper size={32} className="text-[#0F62FE] opacity-50" />
          </div>
        </div>
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Outbreaks</p>
              <p className="text-2xl font-semibold text-[#161616] mt-1">
                {notices.filter(n => n.type === 'outbreak' || n.type === 'alert').length}
              </p>
            </div>
            <Users size={32} className="text-[#FF6B00] opacity-50" />
          </div>
        </div>
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Guidelines</p>
              <p className="text-2xl font-semibold text-[#161616] mt-1">
                {notices.filter(n => n.type === 'guideline').length}
              </p>
            </div>
            <Syringe size={32} className="text-[#24A148] opacity-50" />
          </div>
        </div>
      </div>

      {/* Notices List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-2 border-[#E0E4E8] border-t-[#0F62FE]"></div>
            <p className="text-sm text-[#6F6F6F] mt-3">Loading notices...</p>
          </div>
        ) : (
          notices.map((notice) => (
            <div key={notice.id} className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getTypeIcon(notice.type)}
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold text-[#161616]">{notice.title}</h3>
                        {getSeverityBadge(notice.severity)}
                      </div>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1">
                          <Calendar size={12} className="text-[#6F6F6F]" />
                          <span className="text-xs text-[#6F6F6F]">{formatDate(notice.date)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin size={12} className="text-[#6F6F6F]" />
                          <span className="text-xs text-[#6F6F6F]">{notice.location}</span>
                        </div>
                        <span className="text-xs text-[#0F62FE]">{notice.category}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm text-[#525252] mb-4">{notice.summary}</p>

                {/* Details */}
                <div className="bg-[#F4F6F9] rounded-lg p-4 mb-4">
                  <h4 className="text-sm font-semibold text-[#161616] mb-2">Key Information</h4>
                  <ul className="space-y-1">
                    {notice.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-[#525252]">
                        <span className="text-[#0F62FE]">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="border-t border-[#E0E4E8] pt-4">
                  <h4 className="text-sm font-semibold text-[#161616] mb-2">Recommended Actions</h4>
                  <ul className="space-y-1">
                    {notice.actions.map((action, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-[#525252]">
                        <CheckCircle size={14} className="text-[#24A148] mt-0.5 flex-shrink-0" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Note */}
      <div className="bg-[#E8F2FF] rounded-lg p-4 border border-[#0F62FE] border-opacity-20">
        <div className="flex items-start space-x-3">
          <Shield size={20} className="text-[#0F62FE] flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-[#161616]">Information Source</p>
            <p className="text-xs text-[#525252] mt-1">
              Health notices are compiled from WHO, CDC, and national health authorities. 
              Always verify critical information with official sources. Updates are provided as they become available.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}