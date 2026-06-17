import { useApp } from '@/context/AppContext';
import { ArrowLeft, ArrowDownRight, ArrowUpRight } from 'lucide-react';

export default function CreditsPage() {
  const { goBack, user, creditTransactions, showToast, addCreditTransaction } = useApp();

  const handleRecharge = (amount: number, credits: number) => {
    const newBalance = (user.creditBalance || 0) + credits;
    addCreditTransaction({
      id: `tx_recharge_${Date.now()}`,
      type: 'income',
      amount: credits,
      source: `积分充值 ${amount}元`,
      createdAt: new Date().toLocaleString('zh-CN'),
      balance: newBalance,
    });
    showToast(`成功充值 ${credits} 积分`, 'success');
  };

  return (
    <div className="min-h-full bg-[#F4F6F8]">
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 flex items-center px-4 py-3 border-b border-gray-100">
        <button onClick={goBack} className="w-8 h-8 flex items-center justify-center -ml-2">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-base font-semibold text-gray-800">积分中心</span>
        </h1>
      </div>

      {/* Balance Card */}
      <div className="mx-4 mt-4 bg-gradient-to-br from-[#2D5AF5] to-[#6B8EF7] rounded-2xl p-6 text-white">
        <p className="text-sm text-white/70 mb-1">
          {user.role === 'enterprise_member' ? '企业积分余额' : '我的积分'}
        </p>
        <p className="text-4xl font-bold font-mono">{user.creditBalance?.toLocaleString()}</p>
        {user.role === 'enterprise_member' && (
          <p className="text-xs text-white/60 mt-2">本月限额：{user.monthlyLimit}积分</p>
        )}
      </div>

      {/* Membership Card */}
      <div className="mx-4 mt-4 bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-800">会员状态</h3>
          <span className="text-xs bg-[#E8EFFD] text-[#2D5AF5] px-2 py-0.5 rounded-full">
            {user.membership === 'enterprise' ? '企业版' : user.membership}
          </span>
        </div>
        <p className="text-xs text-gray-500">有效期至 {user.membershipExpiry}</p>
        <div className="mt-3 flex gap-2">
          {user.membership !== 'enterprise' && (
            <button className="flex-1 bg-[#2D5AF5] text-white text-xs py-2.5 rounded-xl font-medium">
              升级企业版
            </button>
          )}
          {user.membership === 'enterprise' && (
            <button className="flex-1 bg-gray-100 text-gray-600 text-xs py-2.5 rounded-xl font-medium">
              企业版续费
            </button>
          )}
        </div>
      </div>

      {/* Recharge Options */}
      <div className="mx-4 mt-4 bg-white rounded-xl p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">积分充值</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { amount: 50, credits: 500 },
            { amount: 100, credits: 1000 },
            { amount: 500, credits: 5000 },
          ].map(opt => (
            <button
              key={opt.amount}
              onClick={() => handleRecharge(opt.amount, opt.credits)}
              className="border border-gray-200 rounded-xl p-3 text-center hover:border-[#2D5AF5] hover:bg-[#E8EFFD] transition-all"
            >
              <p className="text-lg font-bold text-gray-800">{opt.amount}元</p>
              <p className="text-xs text-[#2D5AF5] mt-0.5">{opt.credits}积分</p>
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-3 text-center">1元 = 10积分 · 微信支付</p>
      </div>

      {/* Transactions */}
      <div className="mx-4 mt-4 bg-white rounded-xl p-4 shadow-sm mb-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">收支明细</h3>
        <div className="space-y-3">
          {creditTransactions.slice(0, 10).map(tx => (
            <div key={tx.id} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                tx.type === 'income' ? 'bg-emerald-50' : 'bg-red-50'
              }`}>
                {tx.type === 'income'
                  ? <ArrowDownRight size={14} className="text-emerald-500" />
                  : <ArrowUpRight size={14} className="text-red-500" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800 truncate">{tx.source}</p>
                <p className="text-xs text-gray-400">{tx.createdAt}</p>
              </div>
              <div className="text-right shrink-0">
                <p className={`text-sm font-medium ${tx.type === 'income' ? 'text-emerald-600' : 'text-red-500'}`}>
                  {tx.type === 'income' ? '+' : ''}{tx.amount}
                </p>
                <p className="text-xs text-gray-400">{tx.balance}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
